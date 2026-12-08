import Card from "@/Componentes/Card"
import Chat from "@/Componentes/Chat"
import Container from "@/Componentes/Container"
import Footer from "@/Componentes/Footer"
import Main from "@/Componentes/Main"
import Navbar from "@/Componentes/Navbar"
import Points from "@/Componentes/Points"
import Slider from "@/Componentes/Slider"
import cardList from "@/Componentes/cardList"
import iconList from "@/Componentes/iconList"
import { useState } from "react"

export default function Home() {

  const [modalChat, setModalChat] = useState(false);
  const [modalNotes, setModalNotes] = useState(false);

  const cards = cardList()

  const icons = iconList()
  
  // estilo dos icones
  const style = "bg-neutral-white p-2 rounded-lg w-[55px] h-[55px] flex justify-center items-center cursor-pointer hover:scale-110 hover:shadow-lg transition-all duration-200 ease-in-out";
  
  return (
    <Container>
      <Main>
        <Navbar/>
        <Slider/>
        <Chat aoFechar={() => setModalChat(false)} aoAbrir={() => setModalChat(true)} open={modalChat}/>
        <section className="grid grid-cols-3 items-stretch ">
          {cards.map((card, index) => (
            <Card key={index} color={card.color}>
              <Card.Header>
                {card.header}  
              </Card.Header>
              <Card.Body>
                {icons.map((icon, index) => (
                  icon.card === card.header ? 
                  <a key={index} href={icon.link ? icon.link : "#"} target="_blank" rel="noreferrer">
                    <div className={style}>
                      <img src={`icons/${icon.name}.png`} alt={icon.name} />
                    </div>
                  </a>
                  : ""
                ))}
              </Card.Body>
            </Card>
          ))}
        </section>
        <section>
          <Points aoFechar={() => setModalNotes(false)} aoAbrir={() => setModalNotes(true)} open={modalNotes}/>
        </section>
      </Main>
      <Footer/>
    </Container>
  )
}