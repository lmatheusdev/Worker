import Modal from "@/Componentes/Modal";
import { useState } from "react";

export default function AddIconModal({
  open,
  aoFechar,
  aoSalvar,
  card
}) {
  const [nome, setNome] = useState("");
  const [link, setLink] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    aoSalvar({
      name: nome.trim(),
      link: link.trim()
    });

    setNome("");
    setLink("");
  }

  const inputStyle = "bg-neutral-white placeholder-neutral-gray border-secondary-green rounded-lg p-3 outline-none hover:opacity-80 focus:ring-2 focus:ring-tertiary-green";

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
          Adicine um novo ícone!
        </h2>

        <p className="text-sm text-neutral-white mb-5">
          Adicione uma ferramenta ao card {card}.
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

        <div className="flex flex-col gap-2 mb-6">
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

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={aoFechar}
            className="text-red-500 px-4 py-2 rounded-lg bg-neutral-white hover:bg-red-500 hover:text-neutral-white transition-colors duration-200"
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-neutral-white text-primary-green  hover:bg-secondary-green hover:text-neutral-white transition-colors duration-200"
          >
            Salvar
          </button>
        </div>
      </form>
    </Modal>
  );
}