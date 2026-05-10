// ============================================
// GazFazt - Página Principal (Home)
// Landing page con hero, servicios, about y contacto
// ============================================
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [RouterLink, FormsModule],
  template: `
    <!-- ===== NAVBAR ===== -->
    <nav class="navbar" [class.scrolled]="isScrolled" id="navbar">
      <div class="container nav-content">
        <a routerLink="/" class="logo">
          <span class="logo-icon">⛽</span>
          <span class="logo-text">Gaz<span class="text-accent">Fazt</span></span>
        </a>

        <ul class="nav-links hide-mobile">
          <li><a href="#inicio" class="nav-link">Inicio</a></li>
          <li><a href="#como-funciona" class="nav-link">¿Cómo funciona?</a></li>
          <li><a href="#quienes-somos" class="nav-link">¿Quiénes somos?</a></li>
          <li><a href="#contacto" class="nav-link">Contáctanos</a></li>
        </ul>

        <div class="nav-actions">
          <a routerLink="/login" class="btn btn-primary btn-sm">Iniciar sesión</a>
          <button class="mobile-menu-btn hide-desktop" (click)="toggleMenu()">
            <span class="hamburger" [class.active]="menuOpen">
              <span></span><span></span><span></span>
            </span>
          </button>
        </div>
      </div>

      <!-- Mobile menu -->
      @if (menuOpen) {
        <div class="mobile-menu">
          <a href="#inicio" class="mobile-link" (click)="toggleMenu()">Inicio</a>
          <a href="#como-funciona" class="mobile-link" (click)="toggleMenu()">¿Cómo funciona?</a>
          <a href="#quienes-somos" class="mobile-link" (click)="toggleMenu()">¿Quiénes somos?</a>
          <a href="#contacto" class="mobile-link" (click)="toggleMenu()">Contáctanos</a>
          <a routerLink="/login" class="btn btn-primary btn-block" (click)="toggleMenu()">Iniciar sesión</a>
        </div>
      }
    </nav>

    <!-- ===== HERO ===== -->
    <section class="hero" id="inicio">
      <div class="hero-bg">
        <div class="hero-gradient"></div>
        <div class="hero-particles">
          <div class="particle p1"></div>
          <div class="particle p2"></div>
          <div class="particle p3"></div>
          <div class="particle p4"></div>
          <div class="particle p5"></div>
        </div>
      </div>

      <div class="container hero-content">
        <div class="hero-text">
          <span class="hero-badge animate-fade-in-up">🚀 Innovación en combustible</span>
          <h1 class="heading-xl animate-fade-in-up" style="animation-delay: 0.1s">
            Paga tu combustible<br>
            <span class="gradient-text">de forma inteligente</span>
          </h1>
          <p class="hero-description animate-fade-in-up" style="animation-delay: 0.2s">
            GazFazt revoluciona la forma en que pagas en estaciones de servicio.
            Recarga, escanea y listo. Sin filas, sin efectivo, sin complicaciones.
          </p>
          <div class="hero-buttons animate-fade-in-up" style="animation-delay: 0.3s">
            <a routerLink="/register" class="btn btn-primary btn-lg">
              Comenzar ahora
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </a>
            <a href="#como-funciona" class="btn btn-secondary btn-lg">Conocer más</a>
          </div>

          <div class="hero-stats animate-fade-in-up" style="animation-delay: 0.4s">
            <div class="stat">
              <span class="stat-number">10K+</span>
              <span class="stat-label">Usuarios</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-number">500+</span>
              <span class="stat-label">Estaciones</span>
            </div>
            <div class="stat-divider"></div>
            <div class="stat">
              <span class="stat-number">99.9%</span>
              <span class="stat-label">Uptime</span>
            </div>
          </div>
        </div>

        <div class="hero-visual animate-fade-in-up" style="animation-delay: 0.3s">
          <div class="hero-card">
            <div class="card-glow"></div>
            <div class="mock-app">
              <div class="mock-header">
                <div class="mock-avatar">JZ</div>
                <div class="mock-info">
                  <span class="mock-name">Juan Zapata</span>
                  <span class="mock-email">usuario&#64;gazfazt.com</span>
                </div>
              </div>
              <div class="mock-balance">
                <span class="mock-balance-label">Saldo disponible</span>
                <span class="mock-balance-amount">$2,450.00</span>
              </div>
              <div class="mock-actions">
                <div class="mock-action">
                  <span class="mock-action-icon">💰</span>
                  <span>Recargar</span>
                </div>
                <div class="mock-action">
                  <span class="mock-action-icon">📱</span>
                  <span>Mi QR</span>
                </div>
                <div class="mock-action">
                  <span class="mock-action-icon">⛽</span>
                  <span>Pagar</span>
                </div>
              </div>
              <div class="mock-transaction">
                <div class="mock-txn">
                  <span class="txn-icon recharge">↑</span>
                  <div class="txn-info">
                    <span class="txn-title">Recarga</span>
                    <span class="txn-date">Hoy, 10:30 AM</span>
                  </div>
                  <span class="txn-amount positive">+$500.00</span>
                </div>
                <div class="mock-txn">
                  <span class="txn-icon payment">↓</span>
                  <div class="txn-info">
                    <span class="txn-title">Magna</span>
                    <span class="txn-date">Ayer, 3:15 PM</span>
                  </div>
                  <span class="txn-amount negative">-$350.00</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== CÓMO FUNCIONA ===== -->
    <section class="how-it-works section" id="como-funciona">
      <div class="container">
        <div class="section-header text-center">
          <span class="section-badge">Proceso simple</span>
          <h2 class="heading-lg">¿Cómo funciona?</h2>
          <p class="section-subtitle">En solo 3 pasos comienza a pagar tu combustible de forma digital</p>
        </div>

        <div class="steps-grid">
          <div class="step-card">
            <div class="step-number">01</div>
            <div class="step-icon">💰</div>
            <h3 class="step-title">Recarga saldo</h3>
            <p class="step-desc">Agrega fondos a tu cuenta de forma rápida y segura desde cualquier dispositivo.</p>
          </div>

          <div class="step-connector">
            <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
              <path d="M0 12h55M50 4l8 8-8 8" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>

          <div class="step-card">
            <div class="step-number">02</div>
            <div class="step-icon">📱</div>
            <h3 class="step-title">Escanea tu QR</h3>
            <p class="step-desc">Presenta tu código QR único en la estación de servicio para identificarte.</p>
          </div>

          <div class="step-connector">
            <svg width="60" height="24" viewBox="0 0 60 24" fill="none">
              <path d="M0 12h55M50 4l8 8-8 8" stroke="var(--accent)" stroke-width="2" stroke-linecap="round"/>
            </svg>
          </div>

          <div class="step-card">
            <div class="step-number">03</div>
            <div class="step-icon">⚡</div>
            <h3 class="step-title">Paga rápidamente</h3>
            <p class="step-desc">El monto se descuenta automáticamente. Sin efectivo, sin complicaciones.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== QUIÉNES SOMOS ===== -->
    <section class="about section" id="quienes-somos">
      <div class="container">
        <div class="about-grid">
          <div class="about-visual">
            <div class="about-card-stack">
              <div class="about-floating-card c1">
                <span class="afc-icon">🔒</span>
                <span class="afc-text">Seguridad bancaria</span>
              </div>
              <div class="about-floating-card c2">
                <span class="afc-icon">⚡</span>
                <span class="afc-text">Pagos instantáneos</span>
              </div>
              <div class="about-floating-card c3">
                <span class="afc-icon">🌍</span>
                <span class="afc-text">+500 estaciones</span>
              </div>
            </div>
          </div>

          <div class="about-content">
            <span class="section-badge">Nuestra misión</span>
            <h2 class="heading-lg">¿Quiénes somos?</h2>
            <p class="about-text">
              GazFazt es una empresa de tecnología comprometida con transformar la experiencia
              de pago en estaciones de servicio. Creemos en un futuro donde la tecnología
              simplifica la vida cotidiana.
            </p>
            <p class="about-text">
              Nuestro equipo está formado por ingenieros, diseñadores y emprendedores apasionados
              por la innovación digital y la experiencia del usuario.
            </p>
            <div class="about-features">
              <div class="about-feature">
                <span class="af-check">✓</span>
                <span>Tecnología de punta</span>
              </div>
              <div class="about-feature">
                <span class="af-check">✓</span>
                <span>Seguridad garantizada</span>
              </div>
              <div class="about-feature">
                <span class="af-check">✓</span>
                <span>Soporte 24/7</span>
              </div>
              <div class="about-feature">
                <span class="af-check">✓</span>
                <span>Interfaz intuitiva</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ===== CONTACTO ===== -->
    <section class="contact section" id="contacto">
      <div class="container">
        <div class="section-header text-center">
          <span class="section-badge">Hablemos</span>
          <h2 class="heading-lg">Contáctanos</h2>
          <p class="section-subtitle">¿Tienes preguntas? Estamos aquí para ayudarte</p>
        </div>

        <div class="contact-grid">
          <div class="contact-info">
            <div class="contact-item">
              <span class="ci-icon">📧</span>
              <div>
                <h4>Correo electrónico</h4>
                <p>soporte&#64;gazfazt.com</p>
              </div>
            </div>
            <div class="contact-item">
              <span class="ci-icon">📍</span>
              <div>
                <h4>Ubicación</h4>
                <p>Ciudad de México, México</p>
              </div>
            </div>
            <div class="contact-item">
              <span class="ci-icon">📞</span>
              <div>
                <h4>Teléfono</h4>
                <p>+52 (55) 1234 5678</p>
              </div>
            </div>
          </div>

          <form class="contact-form" (ngSubmit)="submitContact()">
            <div class="form-group">
              <label class="form-label" for="contact-name">Nombre</label>
              <input class="form-control" id="contact-name" type="text"
                     placeholder="Tu nombre completo"
                     [(ngModel)]="contactForm.name" name="name" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="contact-email">Correo electrónico</label>
              <input class="form-control" id="contact-email" type="email"
                     placeholder="tu&#64;correo.com"
                     [(ngModel)]="contactForm.email" name="email" required>
            </div>
            <div class="form-group">
              <label class="form-label" for="contact-message">Mensaje</label>
              <textarea class="form-control" id="contact-message" rows="5"
                        placeholder="Escribe tu mensaje..."
                        [(ngModel)]="contactForm.message" name="message" required></textarea>
            </div>
            <button type="submit" class="btn btn-primary btn-lg btn-block">
              Enviar mensaje
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z"/>
              </svg>
            </button>
          </form>
        </div>
      </div>
    </section>

    <!-- ===== FOOTER ===== -->
    <footer class="footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a routerLink="/" class="logo">
              <span class="logo-icon">⛽</span>
              <span class="logo-text">Gaz<span class="text-accent">Fazt</span></span>
            </a>
            <p class="footer-desc">
              Revolucionando el pago de combustible con tecnología digital.
            </p>
            <div class="social-links">
              <a href="#" class="social-link" aria-label="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
              </a>
              <a href="#" class="social-link" aria-label="Twitter">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg>
              </a>
              <a href="#" class="social-link" aria-label="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/></svg>
              </a>
            </div>
          </div>

          <div class="footer-links-group">
            <h4 class="footer-title">Navegación</h4>
            <ul class="footer-links">
              <li><a href="#inicio">Inicio</a></li>
              <li><a href="#como-funciona">¿Cómo funciona?</a></li>
              <li><a href="#quienes-somos">¿Quiénes somos?</a></li>
              <li><a href="#contacto">Contáctanos</a></li>
            </ul>
          </div>

          <div class="footer-links-group">
            <h4 class="footer-title">Legal</h4>
            <ul class="footer-links">
              <li><a href="#">Términos de servicio</a></li>
              <li><a href="#">Política de privacidad</a></li>
              <li><a href="#">Cookies</a></li>
            </ul>
          </div>
        </div>

        <div class="footer-bottom">
          <p>© 2024 GazFazt. Todos los derechos reservados. Proyecto académico.</p>
        </div>
      </div>
    </footer>
  `,
  styleUrl: './home.component.css'
})
export class HomeComponent {
  isScrolled = false;
  menuOpen = false;
  contactForm = { name: '', email: '', message: '' };

  constructor() {
    if (typeof window !== 'undefined') {
      window.addEventListener('scroll', () => {
        this.isScrolled = window.scrollY > 50;
      });
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  submitContact(): void {
    alert('¡Mensaje enviado! Gracias por contactarnos.');
    this.contactForm = { name: '', email: '', message: '' };
  }
}
