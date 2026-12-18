import { Component } from '@angular/core';
import { ActivatedRoute, NavigationEnd, Router, RouterOutlet } from '@angular/router';
import { NavbarComponent } from "../components/navbar/navbar.component";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [CommonModule, NavbarComponent, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'AlegraAPI-ng';
  
  showNavbar = true;
  
  constructor(private router: Router, private route: ActivatedRoute) {
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        let currentRoute = this.route.root;
        while (currentRoute.firstChild) {
          currentRoute = currentRoute.firstChild;
        }
        this.showNavbar = !currentRoute.snapshot.data['hideNavbar'];
      }
    });
  }

  //   showNavbar = true;
  
  // constructor(private router: Router) {
  //   this.router.events.subscribe(event => {
  //     if (event instanceof NavigationEnd) {
  //       // Rutas donde NO quieres mostrar el navbar
  //       const hiddenRoutes = ['/crear-proveedor'];
  //       this.showNavbar = !hiddenRoutes.includes(event.url);
  //     }
  //   });
  // }
}
