import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products {
  images = [
    { src: 'assets/images/img1.png', title: 'Computer' },
    { src: 'assets/images/img2.png', title: 'Laptops' },
    { src: 'assets/images/img3.png', title: 'Technology' },
    { src: 'assets/images/img4.png', title: 'Startup' },
    { src: 'assets/images/img5.png', title: 'Meetings' },
    { src: 'assets/images/img6.png', title: 'Business' },
    { src: 'assets/images/img7.png', title: 'Computer' },
    { src: 'assets/images/img8.png', title: 'Laptops' },
    { src: 'assets/images/img9.png', title: 'Technology' },
    { src: 'assets/images/img10.png', title: 'Startup' },
    { src: 'assets/images/img11.png', title: 'Meetings' },
    { src: 'assets/images/img12.png', title: 'Business' },
    { src: 'assets/images/img13.png', title: 'Computer' },
    { src: 'assets/images/img14.png', title: 'Laptops' },
    { src: 'assets/images/img15.png', title: 'Technology' },
    { src: 'assets/images/img16.png', title: 'Startup' }
  ];
}
