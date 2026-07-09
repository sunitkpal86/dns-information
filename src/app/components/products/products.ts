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
    { src: 'assets/images/img1.png', title: 'Office Space' },
    { src: 'assets/images/img2.png', title: 'Team Work' },
    { src: 'assets/images/img3.png', title: 'Technology' },
    { src: 'assets/images/img4.png', title: 'Startup' },
    { src: 'assets/images/img5.png', title: 'Meetings' },
    { src: 'assets/images/img6.png', title: 'Business' }
  ];
}
