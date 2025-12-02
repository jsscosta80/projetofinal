import { Component, Input, OnInit } from '@angular/core';

interface Slide {
  image: string;
  title: string;
  link: string;
}

@Component({
  selector: 'app-carousel',
  templateUrl: './carousel.component.html',
  styleUrls: ['./carousel.component.css']
})
export class CarouselComponent implements OnInit {

  @Input() slides: Slide[] = [];

  index = 0;

  ngOnInit() {
    setInterval(() => this.next(), 3000);
  }

  next() {
    this.index = (this.index + 1) % this.slides.length;
  }

  prev() {
    this.index = (this.index - 1 + this.slides.length) % this.slides.length;
  }
}

