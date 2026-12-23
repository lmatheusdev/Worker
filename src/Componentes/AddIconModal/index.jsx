
import Modal from "@/Componentes/Modal";
import { useEffect, useState } from "react";

export default function AddIconModal({
  open,
  aoFechar,
  aoSalvar,
  card,
  atalhoEditando = null,
}) {
  const [nome, setNome] = useState("");
  const [link, setLink] = useState("");
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState("");

  const modoEdicao = Boolean(atalhoEditando);

  // Preenche o formulário conforme o modo de utilização.
  useEffect(() => {
    if (open) {
      setNome(atalhoEditando?.name ?? "");
      setLink(atalhoEditando?.link ?? "");
      setErro("");
    }
  }, [open, atalhoEditando]);

  async function handleSubmit(e) {
    e.preventDefault();

    setSalvando(true);
    setErro("");

    try {
      await aoSalvar({
        name: nome.trim(),
        link: link.trim(),
      });

      setNome("");
      setLink("");
    } catch (error) {
      console.error("Erro ao salvar atalho:", error);
      setErro("Não foi possível salvar o atalho. Tente novamente.");
    } finally {
      setSalvando(false);
    }
  }

  const inputStyle =
    "bg-neutral-white placeholder-neutral-gray border-secondary-green rounded-lg p-3 outline-none hover:opacity-80 focus:ring-2 focus:ring-tertiary-green";

  return (
    <Modal
      open={open}
      aoFechar={aoFechar}
      overLayClassName="bg-black/50 flex items-center justify-center p-4"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-primary-green rounded-xl p-6 w-full max-w-md shadow-xl"
      >
        <h2 className="text-neutral-white text-2xl font-bold mb-2">
          {modoEdicao ? "Editar atalho" : "Adicione um novo ícone!"}
        </h2>

        <p className="text-sm text-neutral-white mb-5">
          {modoEdicao
            ? `Altere as informações do atalho no card ${card}.`
            : `Adicione uma ferramenta ao card ${card}.`}
        </p>

        <div className="flex flex-col gap-2 mb-4">
          <label htmlFor="nome" className="text-neutral-white font-medium">
            Nome:
          </label>

          <input
            id="nome"
            type="text"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Google Drive"
            required
            maxLength={40}
            className={inputStyle}
          />
        </div>

        <div className="flex flex-col gap-2 mb-4">
          <label htmlFor="link" className="text-neutral-white font-medium">
            Link:
          </label>

          <input
            id="link"
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://www.exemplo.com"
            required
            className={inputStyle}
          />
        </div>

        {erro && (
          <p className="text-red-300 text-sm mb-4">
            {erro}
          </p>
        )}

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={aoFechar}
            disabled={salvando}
            className="text-red-500 px-4 py-2 rounded-lg bg-neutral-white hover:bg-red-500 hover:text-neutral-white transition-colors duration-200 disabled:opacity-50"
          >
            Cancelar
          </button>

          <button
            type="submit"
            disabled={salvando}
            className="px-4 py-2 rounded-lg bg-neutral-white text-primary-green hover:bg-secondary-green hover:text-neutral-white transition-colors duration-200 disabled:opacity-50"
          >
            {salvando
              ? "Salvando..."
              : modoEdicao
                ? "Salvar alterações"
                : "Salvar"}
          </button>
        </div>
      </form>
    </Modal>
  );
}