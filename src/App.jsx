import { useState } from "react";
import Envelope from "./Envelope";
import Card from "./Card";
import Snow from "./Snow";

const cards = [
  {
    content: (
      <>
        <p>Merry Christmas, Sanskruti!😊</p>
        <p>Just wanted to say thank you — having you around means a lot to me💕.</p>

      </>
    ),
    button: "Continue"
  },
  {
    content: (
      <>
        <p className="emphasis">And I'm sorry....😔.</p>
        <p>For Being Annoying Sometimes🥺.
          <br />
          For Not Being the Best Version of Myself Always.
          <br />
          And for anything I may have done that caused you even a bit of hurt🙁.

        </p>

      </>
    ),
    button: "One last thing"
  },
  {
    content: (
      <>
        <p className="promise">
          I promise that no matter how busy life gets,
          <br />
          I’ll always be around when you need me🤗.
          <br />
          And please never hesitate to share anything with me😊
          <br />
          I’m always here for you 🙌
        </p>
        <span className="signature">– Uday</span>
      </>
    )
  }
];

export default function App() {
  const [started, setStarted] = useState(false); // envelope opened?
  const [index, setIndex] = useState(0);

  return (
    <div className={`app ${index === cards.length - 1 ? "final" : ""}`}>

      <Snow slow={index === cards.length - 1} />


      <div className="stage">
        {/* ENVELOPE — ONLY ONCE */}
        {!started && (
          <Envelope onOpen={() => setStarted(true)} />
        )}

        {/* CARDS */}
        {started && (
          <Card
            isLast={index === cards.length - 1}
            onNext={() => setIndex((i) => i + 1)}
            onBack={() => setIndex((i) => i - 1)}
            canGoBack={index > 0}
            buttonText={cards[index].button}
          >
            {cards[index].content}
          </Card>

        )}
      </div>
    </div>
  );
}
