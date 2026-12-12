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

  return (
    <Modal
      open={open}
      aoFechar={aoFechar}
      overLayClassName="bg-black/50 flex items-center justify-center p-4"
    >
      <form
        onSubmit={handleSubmit}
        className="bg-neutral-white rounded-xl p-6 w-full max-w-md shadow-xl"
      >
        <h2 className="text-xl font-bold mb-2">
          Adicionar novo atalho
        </h2>

        <p className="text-sm text-gray-500 mb-5">
          Adicione uma ferramenta ao card {card}.
        </p>

        <div className="flex flex-col gap-2 mb-4">
          <label htmlFor="nome" className="font-medium">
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
            className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-col gap-2 mb-6">
          <label htmlFor="link" className="font-medium">
            Link:
          </label>

          <input
            id="link"
            type="url"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            placeholder="https://www.exemplo.com"
            required
            className="border rounded-lg p-3 outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={aoFechar}
            className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
          >
            Cancelar
          </button>

          <button
            type="submit"
            className="px-4 py-2 rounded-lg bg-blue-600 text-neutral-white hover:bg-blue-700"
          >
            Salvar
          </button>
        </div>
      </form>
    </Modal>
  );
}