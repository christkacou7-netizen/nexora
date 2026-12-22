import { supabase } from '@/lib/supabase';

export interface ClientProfile {
  id: string;
  full_name: string | null;
  avatar_url: string | null;
  preferred_language: string | null;
  created_at: string;
  updated_at: string | null;
}

export interface ClientAgent {
  id: string;
  agent_key: string;
  name: string;
  description: string | null;
  features: string[] | null;
  status: 'active' | 'pending' | 'suspended';
  created_at: string;
}

export interface ClientSubscription {
  plan_name: string;
  status: string;
  started_at: string | null;
  renews_at: string | null;
}

export interface ClientPayment {
  id: string;
  amount: number;
  currency: string;
  paid_at: string;
  description: string | null;
}

export type Result<T> =
  | { state: 'loading' }
  | { state: 'ready'; data: T }
  | { state: 'unavailable' };

export type TablePresence = {
  checked: boolean;
  profiles: boolean;
  userAgents: boolean;
  subscriptions: boolean;
  payments: boolean;
};

/**
 * Detects which of the app's tables actually exist on the connected project,
 * so pages can distinguish "empty" from "not deployed yet" honestly.
 * Runs once per page load; results are cached in memory.
 */
let presenceCache: Promise<TablePresence> | null = null;

export function getTablePresence(): Promise<TablePresence> {
  if (!presenceCache) {
    presenceCache = (async (): Promise<TablePresence> => {
      const presence: TablePresence = {
        checked: true, profiles: false, userAgents: false, subscriptions: false, payments: false,
      };
      const [profiles, agents, subs, payments] = await Promise.all([
        supabase.from('profiles').select('id').limit(1),
        supabase.from('user_agents').select('id').limit(1),
        supabase.from('subscriptions').select('plan_name').limit(1),
        supabase.from('payments').select('id').limit(1),
      ]);
      presence.profiles = !profiles.error;
      presence.userAgents = !agents.error;
      presence.subscriptions = !subs.error;
      presence.payments = !payments.error;
      return presence;
    })();
  }
  return presenceCache;
}

async function getSessionUid(): Promise<string | null> {
  const { data } = await supabase.auth.getSession();
  return data.session?.user.id ?? null;
}

/**
 * Reads the client profile; if the row does not exist yet, returns null data
 * (the UI then shows metadata-based values and offers to create it).
 */
export async function fetchProfile(): Promise<Result<ClientProfile | null>> {
  const uid = await getSessionUid();
  if (!uid) return { state: 'unavailable' };
  const presence = await getTablePresence();
  if (!presence.profiles) return { state: 'unavailable' };
  const { data, error } = await supabase
    .from('profiles')
    .select('id, full_name, avatar_url, preferred_language, created_at, updated_at')
    .eq('id', uid)
    .maybeSingle();
  if (error) return { state: 'unavailable' };
  return { state: 'ready', data };
}

/** Creates the profile row if missing (upsert on primary key, owner-scoped). */
export async function ensureProfile(fullName: string): Promise<{ ok: boolean }> {
  const uid = await getSessionUid();
  if (!uid) return { ok: false };
  const { error } = await supabase
    .from('profiles')
    .upsert({ id: uid, full_name: fullName, preferred_language: 'fr' }, { onConflict: 'id' });
  return { ok: !error };
}

export async function fetchMyAgents(): Promise<Result<ClientAgent[]>> {
  const uid = await getSessionUid();
  if (!uid) return { state: 'unavailable' };
  const presence = await getTablePresence();
  if (!presence.userAgents) return { state: 'unavailable' };
  const { data, error } = await supabase
    .from('user_agents')
    .select('id, agent_key, name, description, features, status, created_at')
    .eq('user_id', uid)
    .order('created_at', { ascending: false });
  if (error) return { state: 'unavailable' };
  return { state: 'ready', data: (data ?? []) as ClientAgent[] };
}

export async function fetchSubscription(): Promise<Result<ClientSubscription>> {
  const uid = await getSessionUid();
  if (!uid) return { state: 'unavailable' };
  const presence = await getTablePresence();
  if (!presence.subscriptions) return { state: 'unavailable' };
  const { data, error } = await supabase
    .from('subscriptions')
    .select('plan_name, status, started_at, renews_at')
    .eq('user_id', uid)
    .maybeSingle();
  if (error || !data) return { state: 'unavailable' };
  return { state: 'ready', data };
}

export async function fetchPayments(): Promise<Result<ClientPayment[]>> {
  const uid = await getSessionUid();
  if (!uid) return { state: 'unavailable' };
  const presence = await getTablePresence();
  if (!presence.payments) return { state: 'unavailable' };
  const { data, error } = await supabase
    .from('payments')
    .select('id, amount, currency, paid_at, description')
    .eq('user_id', uid)
    .order('paid_at', { ascending: false });
  if (error) return { state: 'unavailable' };
  return { state: 'ready', data: (data ?? []) as ClientPayment[] };
}

export interface ProfileUpdates {
  full_name?: string;
  preferred_language?: string;
  avatar_url?: string;
}

export async function updateProfileFields(fields: ProfileUpdates): Promise<{ ok: boolean }> {
  const uid = await getSessionUid();
  if (!uid) return { ok: false };
  const presence = await getTablePresence();
  if (!presence.profiles) return { ok: false };
  const { error } = await supabase
    .from('profiles')
    .update(fields)
    .eq('id', uid);
  return { ok: !error };
}

export async function uploadAvatar(file: File): Promise<{ ok: boolean; url?: string; reason?: string }> {
  const uid = await getSessionUid();
  if (!uid) return { ok: false, reason: 'no-session' };
  const ext = file.name.split('.').pop() ?? 'jpg';
  const path = `${uid}/avatar-${Date.now()}.${ext}`;
  const { error } = await supabase.storage.from('avatars').upload(path, file, { upsert: true });
  if (error) return { ok: false, reason: error.message };
  const { data } = supabase.storage.from('avatars').getPublicUrl(path);
  return { ok: true, url: data.publicUrl };
}
