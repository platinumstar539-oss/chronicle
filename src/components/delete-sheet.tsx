import { deleteSheet } from "@/app/manage-actions";
export function DeleteSheet({ campaign, id, label }: { campaign: string; id: string; label: string }) {
  return (
    <details className="my-3"><summary className="cursor-pointer text-accent">{label}</summary>
      <form action={deleteSheet} className="mt-2"><input type="hidden" name="campaign" value={campaign} /><input type="hidden" name="id" value={id} />
        <p>A ficha, o Jinki e o inventário serão apagados.</p><button className="underline">Confirmar exclusão</button></form>
    </details>
  );
}
