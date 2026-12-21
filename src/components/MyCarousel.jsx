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
  return (
    <div data-testid="myCarouselWrapper">
      {/* Kodlarını buraya ekle, bu div'i ve data-testid="myCarouselWrapper" kısmını silme. */}
    </div>
  );
}
