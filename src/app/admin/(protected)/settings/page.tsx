import { AdminPageHeader } from "@/components/admin/page-header";
import { SettingsEditor, type AdminSetting } from "@/components/admin/settings-editor";
import { requireSuperAdmin } from "@/lib/auth/guards";
import { createClient } from "@/lib/supabase/server";
import type { Json } from "@/types/database";

export const dynamic = "force-dynamic";

function toSettingValue(value: Json): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value.filter((item) => typeof item === "string").join(", ");
  return "";
}

export default async function AdminSettingsPage() {
  await requireSuperAdmin();
  const supabase = await createClient();
  const { data } = await supabase.from("site_settings").select("key, value").order("key");

  const settings: AdminSetting[] = (data ?? [])
    .filter((row) => typeof row.value === "string" || Array.isArray(row.value))
    .map((row) => ({
      key: row.key,
      value: toSettingValue(row.value),
      isList: row.key === "contact_phones",
    }));

  return (
    <>
      <AdminPageHeader
        title="Public settings"
        description="Contact details and public slogans. Changes require super-admin access."
      />
      <SettingsEditor settings={settings} />
    </>
  );
}
