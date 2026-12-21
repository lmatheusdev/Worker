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
import { useState } from "react"

export default function Home() {

  const [modalChat, setModalChat] = useState(false);
  // const [modalNotes, setModalNotes] = useState(false);
  const [modalAdd, setModalAdd] = useState(false);
  const [cardSelecionado, setCardSelecionado] = useState(null);
  const { user } = useAuth();

  const setor = user.setor.trim().toLowerCase()

  const [icons, setIcons] = useState(() => iconList());
  const filteredIcons = icons.filter((icon) =>
  icon.setor.includes(setor)
  );

  const cards = cardList()

  function handleAddIcon({ name, link }) {

  const novoIcone = {
    name,
    link,
    card: cardSelecionado,
    setor: [setor],
    custom: true
  };

  setIcons((prevIcons) => [
    ...prevIcons.filter(
      (icon) =>
        !(icon.name === "add" && icon.card === cardSelecionado)
    ),
    novoIcone
  ]);

  setModalAdd(false);
  setCardSelecionado(null);
}

  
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
          }}
          aoSalvar={handleAddIcon}
          card={cardSelecionado}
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
                    <a
                      key={icon.name}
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
                  ))}

                <button
                  type="button"
                  className={style}
                  onClick={() => {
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