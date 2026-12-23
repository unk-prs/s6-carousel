// data.js içinden data değişkenini import et
// https://reactstrap.github.io/?path=/docs/components-carousel--carousel adresinde çalışan bir carousel kodu var.
// Örneği incele ve kullan. İleri ve Geri componentlarının ve fonksiyonlarının nasıl kullanıldığına dikkat et.
import { data } from "../data";
import React, { useState } from "react";
import {
  Carousel,
  CarouselItem,
  CarouselControl,
  CarouselIndicators,
  CarouselCaption,
} from 'reactstrap';


export default function MyCarousel() {
    const [activeIndex, setActiveIndex] = useState(0);
    const [animating, setAnimating] = useState(false);

    const next = () => {
      if (animating || data.length === 0) return;
      setActiveIndex((index) => (index + 1) % data.length);
    };

    const previous = () => {
      if (animating || data.length === 0) return;
      setActiveIndex((index) => (index - 1 + data.length) % data.length);
    };

    const goToIndex = (index) => {
      if (animating) return;
      setActiveIndex(index);
    };

  return (
    <div data-testid="myCarouselWrapper">
      <Carousel activeIndex={activeIndex} next={next} previous={previous}>
        <CarouselIndicators
          items={data}
          activeIndex={activeIndex}
          onClickHandler={goToIndex}
        />

        {data.map((item, index) => (
          <CarouselItem
            key={item.src ?? index}
            onExiting={() => setAnimating(true)}
            onExited={() => setAnimating(false)}
          >
            <img src={item.src} alt={item.altText} className="d-block w-100" />
            <CarouselCaption
               captionHeader={item.title}
               captionText={item.caption ?? ""}
            />
          </CarouselItem>
        ))}

        <CarouselControl
          direction="prev"
          directionText="Geri"
          onClickHandler={previous}
        />
        <CarouselControl
          direction="next"
          directionText="İleri"
          onClickHandler={next}
        />
      </Carousel>
    </div>
  );
}
