export type CoordinatorStatus = 'none' | 'pending' | 'approved' | 'revoked';
export type CoordinatorRow = { id:string; email:string; name:string; status:CoordinatorStatus };

// Only pass app_metadata from a fresh Auth lookup. Never use editable user_metadata for access.
export function coordinatorStatus(meta:Record<string, unknown> | undefined):CoordinatorStatus {
  const value = meta?.trilha_coordenador;
  return value === 'pending' || value === 'approved' || value === 'revoked' ? value : 'none';
}

export function requestTransition(status:CoordinatorStatus, renew:boolean):CoordinatorStatus {
  if (status === 'none' || (status === 'revoked' && renew)) return 'pending';
  return status;
}

export function decision(isAdmin:boolean, approve:boolean):CoordinatorStatus {
  if (!isAdmin) throw new Error('Apenas o ADM pode alterar coordenadores.');
  return approve ? 'approved' : 'revoked';
}
