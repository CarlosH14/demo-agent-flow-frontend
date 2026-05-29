import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-footer',
  standalone: true,
  imports: [RouterLink, MatIconModule],
  template: `
    <footer class="footer">
      <div class="footer-content">
        <div class="footer-brand">
          <h2 class="brand-name">StyleHub</h2>
          <p>Moda que te define. Calidad que perdura.</p>
          <div class="social-icons">
            <mat-icon>instagram</mat-icon>
            <mat-icon>facebook</mat-icon>
            <mat-icon>pinterest</mat-icon>
          </div>
        </div>
        <div class="footer-links">
          <h4>Tienda</h4>
          <a routerLink="/catalog">Catálogo</a>
          <a routerLink="/catalog" [queryParams]="{category:'women'}">Mujer</a>
          <a routerLink="/catalog" [queryParams]="{category:'men'}">Hombre</a>
          <a routerLink="/catalog" [queryParams]="{category:'accessories'}">Accesorios</a>
        </div>
        <div class="footer-links">
          <h4>Ayuda</h4>
          <a href="#">Guía de tallas</a>
          <a href="#">Envíos y devoluciones</a>
          <a href="#">Preguntas frecuentes</a>
          <a href="#">Contáctanos</a>
        </div>
        <div class="footer-links">
          <h4>Empresa</h4>
          <a href="#">Nuestra historia</a>
          <a href="#">Sostenibilidad</a>
          <a href="#">Trabaja con nosotros</a>
          <a href="#">Política de privacidad</a>
        </div>
      </div>
      <div class="footer-bottom">
        <p>© 2024 StyleHub. Todos los derechos reservados.</p>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background: #1a1a1a;
      color: #ccc;
      margin-top: 60px;
    }
    .footer-content {
      display: grid;
      grid-template-columns: 2fr 1fr 1fr 1fr;
      gap: 40px;
      padding: 60px 60px 40px;
      max-width: 1200px;
      margin: 0 auto;
    }
    .brand-name {
      font-family: 'Playfair Display', serif;
      color: #fff;
      font-size: 1.8rem;
      margin: 0 0 12px;
    }
    .footer-brand p { font-size: 0.9rem; line-height: 1.6; }
    .social-icons { display: flex; gap: 16px; margin-top: 20px; }
    .social-icons mat-icon { cursor: pointer; color: #c49a6c; }
    .footer-links { display: flex; flex-direction: column; gap: 10px; }
    .footer-links h4 { color: #fff; font-size: 0.9rem; letter-spacing: 1px; text-transform: uppercase; margin: 0 0 8px; }
    .footer-links a { color: #aaa; text-decoration: none; font-size: 0.85rem; transition: color 0.2s; }
    .footer-links a:hover { color: #c49a6c; }
    .footer-bottom { border-top: 1px solid #333; padding: 20px 60px; text-align: center; font-size: 0.8rem; color: #666; }
    @media (max-width: 768px) {
      .footer-content { grid-template-columns: 1fr 1fr; padding: 40px 24px 20px; }
      .footer-bottom { padding: 16px 24px; }
    }
  `]
})
export class FooterComponent {}
