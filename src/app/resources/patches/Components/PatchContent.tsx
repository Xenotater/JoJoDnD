"use client";

import Divider from "@/app/Components/Layout/Divider/Divider";
import { PatchNote } from "@/app/Models/Resources.model";
import PatchNoteItem from "./PatchNote";
import Select from "@/app/Components/Layout/Forms/Controlled/Select";
import { useState } from "react";
import { useTranslations } from "next-intl";

export default function PatchContent({notes}: {notes: PatchNote[]}) {
  const [patchType, setPatchType] = useState<"system" | "website">("system");
  const t = useTranslations("Resources");
  
  return (
    <div>
        <Divider />
        <div className="flex justify-center">
          <Select className="text-2xl border-2 rounded-md bg-white p-1" value={patchType} onChange={(e) => setPatchType(e.currentTarget.value as "system" | "website")}>
            <option value="system">{t("system")}</option>
            <option value="website">{t("website")}</option>
          </Select>
        </div>
        <Divider />
        {notes.filter(p => p.type == patchType).map((note, index) => (
          <div key={index}>
            <PatchNoteItem note={note} />
            {index < notes.length - 1 && <Divider />}
          </div>
        ))}
    </div>
  )
}