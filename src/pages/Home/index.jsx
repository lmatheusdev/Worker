import AddIconModal from "@/Componentes/AddIconModal"
import Card from "@/Componentes/Card"
import cardList from "@/Componentes/CardList"
import Chat from "@/Componentes/Chat"
import Container from "@/Componentes/Container"
import Footer from "@/Componentes/Footer"
import iconList from "@/Componentes/IconList"
import Main from "@/Componentes/Main"
import Navbar from "@/Componentes/Navbar"
import Slider from "@/Componentes/Slider"
import { useAuth } from "@/Context/useAuth"
import { apiRequest } from "@/Services/api"
import { useEffect, useState } from "react"


export default function Home() {

  const [modalChat, setModalChat] = useState(false);
  // const [modalNotes, setModalNotes] = useState(false);
  const [modalAdd, setModalAdd] = useState(false);
  const [cardSelecionado, setCardSelecionado] = useState(null);
  const [menuContexto, setMenuContexto] = useState(null);
  const [atalhoEditando, setAtalhoEditando] = useState(null);
  const [icons, setIcons] = useState(() => iconList());
  const [carregandoAtalhos, setCarregandoAtalhos] = useState(true);

  const { user } = useAuth();

  const setor = user.setor.trim().toLowerCase()

  useEffect(() => {
    const carregarAtalhos = async () => {
      try {
        const atalhos = await apiRequest(
          "/api/atalhos",
          {},
          user.token
        );

        const atalhosPersonalizados = atalhos.map((atalho) => ({
          ...atalho,
          setor: [setor],
          custom: true,
        }));

        setIcons((atalhosAtuais) => [
          ...atalhosAtuais.filter((icone) => !icone.custom),
          ...atalhosPersonalizados,
        ]);
      } catch (error) {
        console.error("Erro ao carregar atalhos personalizados:", error);
      } finally {
        setCarregandoAtalhos(false);
      }
    };

    carregarAtalhos();
}, [user.token, setor]);


useEffect(() => {
  if (!menuContexto) return;

  const fecharMenu = () => {
    setMenuContexto(null);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Escape") {
      fecharMenu();
    }
  };

  document.addEventListener("click", fecharMenu);
  document.addEventListener("keydown", handleKeyDown);

  return () => {
    document.removeEventListener("click", fecharMenu);
    document.removeEventListener("keydown", handleKeyDown);
  };
}, [menuContexto]);

  
  const filteredIcons = icons.filter((icon) =>
  icon.setor.includes(setor)
  );

  const cards = cardList()

  
  const handleAddIcon = async ({ name, link }) => {
    try {
      const editando = Boolean(atalhoEditando);

      const atalhoSalvo = await apiRequest(
        editando
          ? `/api/atalhos/${atalhoEditando.id}`
          : "/api/atalhos",
        {
          method: editando ? "PUT" : "POST",
          body: JSON.stringify({
            name,
            link,
            card: cardSelecionado,
          }),
        },
        user.token
      );

      if (editando) {
        setIcons((prevIcons) =>
          prevIcons.map((icon) =>
            icon.id === atalhoEditando.id
              ? {
                  ...atalhoSalvo,
                  setor: [setor],
                  custom: true,
                }
              : icon
          )
        );
      } else {
        setIcons((prevIcons) => [
          ...prevIcons,
          {
            ...atalhoSalvo,
            setor: [setor],
            custom: true,
          },
        ]);
      }

      setModalAdd(false);
      setCardSelecionado(null);
      setAtalhoEditando(null);

    } catch (error) {
      console.error("Erro ao salvar atalho:", error);
      throw error;
    }
  };

  const handleDeleteIcon = async (atalho) => {
    if (!atalho.custom) return;

    const confirmar = window.confirm(
      `Deseja realmente excluir o atalho "${atalho.name}"?`
    );

    if (!confirmar) return;

    try {
      await apiRequest(
        `/api/atalhos/${atalho.id}`,
        {
          method: "DELETE",
        },
        user.token
      );

      setIcons((prevIcons) =>
        prevIcons.filter((icon) => icon.id !== atalho.id)
      );
    } catch (error) {
      console.error("Erro ao excluir atalho:", error);
      alert("Não foi possível excluir o atalho. Tente novamente.");
    }
  };
  
  // estilo dos icones
  const style = "bg-neutral-white p-2 rounded-lg w-[55px] h-[55px] flex justify-center items-center cursor-pointer hover:scale-110 hover:shadow-lg transition-all duration-200 ease-in-out";
  
  return (
    <Container>
      <Main>
        <Navbar/>
        <Slider/>
        <Chat aoFechar={() => setModalChat(false)} aoAbrir={() => setModalChat(true)} open={modalChat}/>
        <AddIconModal
          open={modalAdd}
          aoFechar={() => {
            setModalAdd(false);
            setCardSelecionado(null);
            setAtalhoEditando(null);
          }}
          aoSalvar={handleAddIcon}
          card={cardSelecionado}
          atalhoEditando={atalhoEditando}
        />
        <section className="grid grid-cols-3 items-stretch ">
          {cards.map((card, index) => (
            <Card key={index} color={card.color}>
              <Card.Header>
                {card.header}  
              </Card.Header>
              <Card.Body>
                {filteredIcons
                  .filter((icon) => icon.card === card.header)
                  .map((icon) => (
                    <div
                      key={icon.id ?? icon.name}
                      className="relative inline-block"
                      onContextMenu={(e) => {
                        if (!icon.custom) return;

                        e.preventDefault();

                        setMenuContexto({
                          id: icon.id,
                        });
                      }}
                    >
                      <a
                        href={icon.link}
                        target="_blank"
                        rel="noreferrer"
                      >
                        <div className={style}>
                          <img
                            src={
                              icon.custom
                                ? `https://www.google.com/s2/favicons?domain=${encodeURIComponent(new URL(icon.link).hostname)}&sz=64`
                                : `icons/${icon.name}.png`
                            }
                            alt={icon.name}
                            onError={(e) => {
                              e.currentTarget.src = "icons/default.png";
                            }}
                          />
                        </div>

                        <div>
                          <p className="text-neutral-white text-sm text-center mt-1">
                            {icon.name}
                          </p>
                        </div>
                      </a>
                      
                      {icon.custom &&
                        menuContexto?.id === icon.id && (
                          <div
                            className="
                              absolute
                              -top-3
                              left-full
                              ml-2
                              z-[9999]
                              flex
                              items-center
                              gap-1
                              whitespace-nowrap
                              rounded-xl
                              border border-white/10
                              bg-neutral-white/30
                              backdrop-blur-md
                              shadow-lg
                              p-1
                            "
                          >
                            <button
                              type="button"
                              onClick={() => {
                                setMenuContexto(null);
                                setAtalhoEditando(icon);
                                setCardSelecionado(icon.card);
                                setModalAdd(true);
                              }}
                              className="
                                flex items-center 
                                rounded-lg
                                px-2 py-2
                                text-xs text-black
                                hover:bg-secondary-green/75
                                hover:text-white
                                transition-all duration-200
                              "
                            >
                              <icon name="pencil" size="xs" />
                              editar
                            </button>

                            <button
                              type="button"
                              onClick={() => {
                                setMenuContexto(null);
                                handleDeleteIcon(icon);
                              }}
                              className="
                                flex items-center 
                                rounded-lg
                                px-2 py-2
                                text-xs text-black
                                hover:bg-red-500/75
                                hover:text-white
                                transition-all duration-200
                              "
                            >
                              <icon name="trash-2" size="xs" />
                              excluir
                            </button>
                          </div>
                        )}

                    </div>
                  ))}

                <button
                  type="button"
                  className={style}
                  onClick={() => {
                    setAtalhoEditando(null);
                    setCardSelecionado(card.header);
                    setModalAdd(true);
                  }}
                >
                  <img src="icons/add1.png" alt="Adicionar" />
                </button>
              </Card.Body>
            </Card>
          ))}
        </section>
        {/* <section>
          <Points aoFechar={() => setModalNotes(false)} aoAbrir={() => setModalNotes(true)} open={modalNotes}/>
        </section> */}
      </Main>
      <Footer/>
    </Container>
  )
}