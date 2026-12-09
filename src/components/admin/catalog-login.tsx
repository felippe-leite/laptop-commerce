"use client";

import { useActionState } from "react";
import { loginCatalog } from "@/app/gerenciar/actions";

export function CatalogLogin() {
  const [error, action, pending] = useActionState(loginCatalog, "");

  return (
    <form className="admin-form" action={action}>
      <label>E-mail<input type="email" name="email" autoComplete="username" required maxLength={254} /></label>
      <label>Senha<input type="password" name="password" autoComplete="current-password" required maxLength={128} /></label>
      {error && <p className="admin-error" role="alert">{error}</p>}
      <button className="button button-dark" type="submit" disabled={pending}>{pending ? "Entrando…" : "Entrar"}</button>
    </form>
  );
}
