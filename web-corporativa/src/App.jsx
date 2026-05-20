// Importamos hooks de React para guardar estado y reaccionar a cambios del navegador.
import { useEffect, useMemo, useState } from "react";
// Importamos iconos de lucide-react para botones y bloques visuales profesionales.
import { ArrowRight, CalendarDays, Check, ChevronLeft, ChevronRight, Clock, Code2, Globe2, LayoutTemplate, Mail, Menu, MonitorCog, MousePointer2, Phone, Send, Sparkles, Store, Users, X } from "lucide-react";

// Definimos las paginas disponibles como datos para reutilizarlas en menu y router.
const navItems = [
  // Home sera la pagina principal de venta.
  { path: "#/", label: "Home" },
  // Sobre nosotros comunica confianza y criterio.
  { path: "#/sobre-nosotros", label: "Sobre nosotros" },
  // Proyectos destacados ensena ejemplos de lo que vende la empresa.
  { path: "#/proyectos", label: "Proyectos destacados" },
  // Servicios presenta los paquetes comerciales.
  { path: "#/servicios", label: "Servicios" },
  // Contacto recoge formulario, telefono, correo y calendario.
  { path: "#/contacto", label: "Contacto" },
];

// Guardamos servicios como datos para que sea facil cambiarlos o ampliarlos despues.
const services = [
  // Una landing esta enfocada a captar clientes para una oferta concreta.
  { icon: LayoutTemplate, title: "Landing page", price: "Desde 390 EUR", text: "Pagina de venta rapida para menus, eventos, reservas o aperturas.", bullets: ["Copy orientado a conversion", "Animaciones suaves", "Formulario conectado"] },
  // Una web corporativa presenta una marca con varias paginas.
  { icon: Globe2, title: "Web corporativa", price: "Desde 790 EUR", text: "Sitio completo para restaurantes que necesitan presencia solida y elegante.", bullets: ["Home y paginas internas", "SEO tecnico inicial", "Diseno responsive"] },
  // Una web con catalogo permite mostrar platos, cartas o productos.
  { icon: Store, title: "Web con catalogo", price: "Desde 1.190 EUR", text: "Catalogo visual para cartas, menus, productos gourmet o servicios.", bullets: ["Filtros por categoria", "Ficha de producto", "Preparada para crecer"] },
  // El mantenimiento mensual mantiene la web viva y segura.
  { icon: MonitorCog, title: "Mantenimiento mensual", price: "Desde 49 EUR/mes", text: "Actualizaciones, pequenos cambios y seguimiento tecnico para no dejar la web parada.", bullets: ["Cambios de carta", "Copias y revisiones", "Mejoras continuas"] },
];

// Definimos proyectos de muestra enfocados a restaurantes para ensenar capacidad visual.
const projects = [
  // Proyecto con enfoque premium para restaurantes gastronomicos.
  { title: "Brasa Norte", type: "Web corporativa", tag: "Restaurante de autor", image: "linear-gradient(135deg, rgba(18,18,18,.15), rgba(18,18,18,.55)), url('https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&w=1200&q=80')" },
  // Proyecto pensado para vender una oferta concreta desde una landing.
  { title: "Sushi Mira", type: "Landing de reservas", tag: "Campana take away", image: "linear-gradient(135deg, rgba(18,18,18,.10), rgba(18,18,18,.50)), url('https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80')" },
  // Proyecto con catalogo para ensenar carta y productos.
  { title: "Dolce Piazza", type: "Catalogo online", tag: "Pizzeria artesanal", image: "linear-gradient(135deg, rgba(18,18,18,.12), rgba(18,18,18,.55)), url('https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1200&q=80')" },
];

// Listamos horas de reunion para el calendario de contacto.
const meetingSlots = ["09:30", "10:30", "12:00", "16:00", "17:30", "19:00"];

// Esta funcion obtiene la ruta actual desde el hash del navegador.
function getCurrentRoute() {
  // Devolvemos el hash actual o Home cuando no hay ninguna ruta escrita.
  return window.location.hash || "#/";
}

// Componente principal que organiza layout, navegacion y paginas.
export default function App() {
  // Guardamos la ruta activa para pintar la pagina correcta.
  const [route, setRoute] = useState(getCurrentRoute);
  // Guardamos si el menu movil esta abierto o cerrado.
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Escuchamos cambios del hash para simular varias paginas sin instalar un router completo.
  useEffect(() => {
    // Creamos una funcion pequena que sincroniza React con la URL.
    const handleHashChange = () => setRoute(getCurrentRoute());
    // Registramos el listener cuando el componente aparece.
    window.addEventListener("hashchange", handleHashChange);
    // Limpiamos el listener cuando React desmonta el componente.
    return () => window.removeEventListener("hashchange", handleHashChange);
  }, []);

  // Cerramos el menu movil cada vez que el usuario cambia de pagina.
  useEffect(() => {
    // Cambiar este estado evita que el panel quede abierto tras navegar.
    setIsMenuOpen(false);
    // Subimos arriba para que cada pagina empiece desde el inicio.
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [route]);

  // Calculamos la pagina visible a partir de la ruta actual.
  const page = useMemo(() => {
    // Cada condicion devuelve un componente de pagina distinto.
    if (route === "#/sobre-nosotros") return <AboutPage />;
    // La ruta de proyectos muestra trabajos destacados.
    if (route === "#/proyectos") return <ProjectsPage />;
    // La ruta de servicios muestra paquetes y precios orientativos.
    if (route === "#/servicios") return <ServicesPage />;
    // La ruta de contacto incluye formulario y calendario.
    if (route === "#/contacto") return <ContactPage />;
    // Cualquier otra ruta vuelve a Home.
    return <HomePage />;
  }, [route]);

  // Renderizamos la estructura comun de todas las paginas.
  return (
    // Este div envuelve todo para controlar fondo y layout global.
    <div className="app-shell">
      {/* Header fijo con marca y navegacion principal. */}
      <header className="site-header">
        {/* Marca clicable que lleva a Home. */}
        <a className="brand" href="#/" aria-label="Ir a Home">
          {/* Simbolo visual de la marca. */}
          <span className="brand-mark">MW</span>
          {/* Nombre comercial temporal que puedes cambiar despues. */}
          <span>MesaWeb Studio</span>
        </a>
        {/* Navegacion de escritorio generada desde navItems. */}
        <nav className="desktop-nav" aria-label="Navegacion principal">
          {/* Pintamos cada enlace del menu principal. */}
          {navItems.map((item) => (
            // Marcamos el enlace activo con aria-current para accesibilidad.
            <a key={item.path} href={item.path} aria-current={route === item.path ? "page" : undefined}>
              {/* Mostramos el texto visible del enlace. */}
              {item.label}
            </a>
          ))}
        </nav>
        {/* Boton comercial visible en escritorio. */}
        <a className="header-cta" href="#/contacto">
          {/* Icono que refuerza la accion de reservar. */}
          <CalendarDays size={18} />
          {/* Texto corto orientado a conversion. */}
          Reservar cita
        </a>
        {/* Boton de menu movil con icono dinamico. */}
        <button className="mobile-menu-button" type="button" aria-label="Abrir menu" onClick={() => setIsMenuOpen((value) => !value)}>
          {/* Si esta abierto mostramos cerrar; si no, mostramos menu. */}
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>
      {/* Panel de navegacion para pantallas pequenas. */}
      {isMenuOpen && (
        // Usamos aside para separar el menu movil del contenido principal.
        <aside className="mobile-nav" aria-label="Navegacion movil">
          {/* Reutilizamos los mismos enlaces para evitar duplicar datos. */}
          {navItems.map((item) => (
            // Cada enlace navega mediante hash a una pagina interna.
            <a key={item.path} href={item.path}>
              {/* Texto de cada opcion del menu movil. */}
              {item.label}
            </a>
          ))}
        </aside>
      )}
      {/* Main contiene la pagina activa. */}
      <main>{page}</main>
      {/* Footer comun con datos de contacto temporales. */}
      <Footer />
    </div>
  );
}

// Pagina Home enfocada a vender la propuesta principal.
function HomePage() {
  // Devolvemos el hero, pruebas visuales, servicios resumidos y llamada final.
  return (
    // Fragment agrupa secciones sin anadir nodos extra al DOM.
    <>
      {/* Hero principal con imagen real de restaurante como primer impacto. */}
      <section className="hero-section">
        {/* Capa de contenido centrada con ancho maximo. */}
        <div className="hero-content reveal">
          {/* Insignia pequena para posicionar el nicho de mercado. */}
          <p className="eyebrow"><Sparkles size={16} /> Webs que hacen apetecible reservar</p>
          {/* Titular claro con foco comercial. */}
          <h1>Disenamos webs irresistibles para restaurantes que quieren vender mas.</h1>
          {/* Parrafo que explica la oferta sin sonar generico. */}
          <p className="hero-copy">Creamos landings, webs corporativas y catalogos online con animaciones elegantes, velocidad y una estrategia clara para convertir visitas en reservas.</p>
          {/* Grupo de acciones principales. */}
          <div className="hero-actions">
            {/* CTA principal hacia contacto. */}
            <a className="primary-button" href="#/contacto">
              {/* Texto de accion directo. */}
              Reservar reunion
              {/* Flecha que indica avance. */}
              <ArrowRight size={19} />
            </a>
            {/* CTA secundario hacia proyectos. */}
            <a className="secondary-button" href="#/proyectos">Ver proyectos</a>
          </div>
        </div>
        {/* Panel flotante con metricas de confianza. */}
        <div className="hero-proof reveal delay-1">
          {/* Cada stat resume un beneficio de venta. */}
          <Stat value="7 dias" label="para primera version" />
          {/* Cada stat mantiene la misma estructura visual. */}
          <Stat value="+35%" label="foco en reservas" />
          {/* Cada stat usa datos orientativos y editables. */}
          <Stat value="100%" label="responsive" />
        </div>
      </section>
      {/* Seccion que presenta beneficios concretos de negocio. */}
      <section className="section split-section">
        {/* Bloque textual de ventas. */}
        <div className="section-copy reveal">
          {/* Etiqueta de contexto. */}
          <p className="eyebrow">Estrategia + diseno + tecnologia</p>
          {/* Titulo de la seccion. */}
          <h2>Tu web debe abrir el apetito antes de que el cliente vea la carta.</h2>
          {/* Texto que baja la idea a algo concreto. */}
          <p>Trabajamos cada pantalla como un recorrido: impacto visual, confianza, platos destacados, prueba social y una reserva facil desde movil.</p>
        </div>
        {/* Grid de razones visuales. */}
        <div className="feature-grid">
          {/* Tarjeta de beneficio relacionada con conversion. */}
          <FeatureCard icon={MousePointer2} title="Conversion clara" text="Botones visibles, mensajes directos y formularios pensados para cerrar reuniones o reservas." />
          {/* Tarjeta de beneficio relacionada con desarrollo. */}
          <FeatureCard icon={Code2} title="Codigo moderno" text="React, Vite y componentes reutilizables para que la web pueda crecer sin rehacerlo todo." />
          {/* Tarjeta de beneficio relacionada con marca. */}
          <FeatureCard icon={Sparkles} title="Animaciones con gusto" text="Movimiento suave para dar sensacion premium sin distraer ni ralentizar la experiencia." />
          {/* Tarjeta de beneficio relacionada con relacion cliente. */}
          <FeatureCard icon={Users} title="Acompanamiento" text="Te ayudamos a ajustar textos, secciones y llamadas a la accion segun tu tipo de restaurante." />
        </div>
      </section>
      {/* Resumen de servicios para llevar al usuario a la pagina completa. */}
      <ServicesPreview />
      {/* CTA final para empujar la conversion. */}
      <FinalCta />
    </>
  );
}

// Pagina Sobre nosotros con tono cercano y profesional.
function AboutPage() {
  // Devolvemos contenido institucional y proceso de trabajo.
  return (
    // Wrapper de pagina interna con separacion superior.
    <PageFrame eyebrow="Sobre nosotros" title="Un estudio pequeno, rapido y obsesionado con que cada web tenga intencion comercial.">
      {/* Layout de dos columnas para historia y metodologia. */}
      <section className="section two-column">
        {/* Texto principal de marca. */}
        <div className="text-panel reveal">
          {/* Parrafo introductorio. */}
          <p>MesaWeb Studio nace para ayudar a restaurantes, cafeterias y negocios gastronomicos a vender mejor desde internet sin perder personalidad.</p>
          {/* Parrafo sobre criterio visual. */}
          <p>No hacemos plantillas frias: construimos paginas con ritmo visual, copy de venta, fotografias protagonistas y una experiencia pensada para moviles.</p>
          {/* Parrafo sobre tecnologia. */}
          <p>Usamos React y herramientas modernas para entregar webs rapidas, mantenibles y preparadas para evolucionar hacia catalogos, reservas o integraciones.</p>
        </div>
        {/* Panel de valores en forma de lista visual. */}
        <div className="values-panel reveal delay-1">
          {/* Valor uno. */}
          <Value title="Velocidad" text="Primeras versiones utiles en pocos dias para validar el enfoque cuanto antes." />
          {/* Valor dos. */}
          <Value title="Criterio visual" text="Interfaces atractivas sin sacrificar claridad ni facilidad de contacto." />
          {/* Valor tres. */}
          <Value title="Mentalidad de venta" text="Cada bloque debe ayudar al visitante a confiar, entender y actuar." />
        </div>
      </section>
    </PageFrame>
  );
}

// Pagina de proyectos destacados.
function ProjectsPage() {
  // Pintamos los proyectos de ejemplo con imagenes y etiquetas.
  return (
    // Marco interno reutilizable.
    <PageFrame eyebrow="Proyectos destacados" title="Conceptos visuales para restaurantes que quieren destacar desde el primer scroll.">
      {/* Grid de tarjetas de proyectos. */}
      <section className="section project-grid">
        {/* Recorremos los proyectos declarados arriba. */}
        {projects.map((project, index) => (
          // Cada proyecto usa imagen de fondo y texto superpuesto.
          <article className="project-card reveal" style={{ backgroundImage: project.image }} key={project.title}>
            {/* Etiqueta pequena con categoria de negocio. */}
            <span>{project.tag}</span>
            {/* Titulo del proyecto. */}
            <h3>{project.title}</h3>
            {/* Tipo de solucion creada. */}
            <p>{project.type}</p>
            {/* Numero decorativo para reforzar composicion. */}
            <strong>0{index + 1}</strong>
          </article>
        ))}
      </section>
    </PageFrame>
  );
}

// Pagina de servicios con ofertas principales.
function ServicesPage() {
  // Devolvemos paquetes detallados y una comparativa simple.
  return (
    // Marco interno reutilizable para paginas.
    <PageFrame eyebrow="Servicios" title="Paquetes claros para lanzar, renovar o mantener tu presencia digital.">
      {/* Seccion de tarjetas de servicios. */}
      <section className="section service-grid">
        {/* Recorremos todos los servicios comerciales. */}
        {services.map((service) => (
          // Cada tarjeta usa el componente ServiceCard.
          <ServiceCard service={service} key={service.title} />
        ))}
      </section>
      {/* Banda explicando el flujo del proyecto. */}
      <section className="section process-band reveal">
        {/* Titulo del proceso. */}
        <h2>Proceso de trabajo</h2>
        {/* Lista horizontal de pasos. */}
        <div className="process-steps">
          {/* Paso inicial de reunion. */}
          <Step number="01" title="Reunion" text="Entendemos tu negocio, publico, carta y objetivo principal." />
          {/* Paso de direccion visual. */}
          <Step number="02" title="Diseno" text="Creamos una propuesta visual atractiva con estructura de venta." />
          {/* Paso tecnico. */}
          <Step number="03" title="Desarrollo" text="Construimos la web en React con rendimiento y responsive." />
          {/* Paso de entrega. */}
          <Step number="04" title="Lanzamiento" text="Publicamos, revisamos y dejamos una base lista para crecer." />
        </div>
      </section>
    </PageFrame>
  );
}

// Pagina de contacto con datos, formulario y calendario.
function ContactPage() {
  // Guardamos el dia seleccionado por el visitante.
  const [selectedDay, setSelectedDay] = useState("2026-06-03");
  // Guardamos la hora seleccionada para la reunion.
  const [selectedSlot, setSelectedSlot] = useState("10:30");

  // Devolvemos una pagina comercial de contacto.
  return (
    // Marco interno reutilizable con titulo de contacto.
    <PageFrame eyebrow="Contacto" title="Reserva una reunion por Teams y vemos que web necesita tu negocio.">
      {/* Layout con formulario y calendario. */}
      <section className="section contact-layout">
        {/* Tarjeta de formulario de contacto. */}
        <form className="contact-form reveal">
          {/* Campo de nombre. */}
          <label>Nombre<input type="text" placeholder="Tu nombre" /></label>
          {/* Campo de restaurante o empresa. */}
          <label>Restaurante o empresa<input type="text" placeholder="Nombre del negocio" /></label>
          {/* Campo de correo. */}
          <label>Email<input type="email" placeholder="hola@tunegocio.com" /></label>
          {/* Campo de mensaje. */}
          <label>Mensaje<textarea placeholder="Cuentame que tipo de web tienes en mente" rows="5" /></label>
          {/* Boton visual de envio. */}
          <button type="button" className="primary-button">
            {/* Icono de enviar. */}
            <Send size={18} />
            {/* Texto del boton. */}
            Enviar solicitud
          </button>
        </form>
        {/* Panel lateral con datos y calendario. */}
        <div className="booking-panel reveal delay-1">
          {/* Bloque de telefono temporal. */}
          <ContactLine icon={Phone} label="Telefono" value="+34 600 123 456" />
          {/* Bloque de correo temporal. */}
          <ContactLine icon={Mail} label="Email" value="hola@mesawebstudio.com" />
          {/* Tarjeta de calendario simulado para seleccionar cita. */}
          <div className="calendar-card">
            {/* Cabecera del calendario. */}
            <div className="calendar-head">
              {/* Boton visual de mes anterior. */}
              <button type="button" aria-label="Mes anterior"><ChevronLeft size={18} /></button>
              {/* Mes mostrado en el calendario demo. */}
              <strong>Junio 2026</strong>
              {/* Boton visual de mes siguiente. */}
              <button type="button" aria-label="Mes siguiente"><ChevronRight size={18} /></button>
            </div>
            {/* Grid de dias disponibles. */}
            <div className="calendar-days">
              {/* Mapeamos dias de ejemplo para una demo editable. */}
              {["2026-06-01", "2026-06-02", "2026-06-03", "2026-06-04", "2026-06-05", "2026-06-08", "2026-06-09", "2026-06-10"].map((day) => (
                // Cada boton cambia el dia elegido.
                <button className={selectedDay === day ? "selected" : ""} type="button" key={day} onClick={() => setSelectedDay(day)}>
                  {/* Mostramos solo el dia del mes para simplificar. */}
                  {day.slice(-2)}
                </button>
              ))}
            </div>
            {/* Lista de horas para reunion por Teams. */}
            <div className="slot-grid">
              {/* Mapeamos horas disponibles. */}
              {meetingSlots.map((slot) => (
                // Cada hora cambia el slot elegido.
                <button className={selectedSlot === slot ? "selected" : ""} type="button" key={slot} onClick={() => setSelectedSlot(slot)}>
                  {/* Icono pequeno de reloj. */}
                  <Clock size={15} />
                  {/* Hora visible. */}
                  {slot}
                </button>
              ))}
            </div>
            {/* Resumen de la reunion seleccionada. */}
            <p className="booking-summary">Reunion por Microsoft Teams: {selectedDay} a las {selectedSlot}</p>
          </div>
        </div>
      </section>
    </PageFrame>
  );
}

// Componente reutilizable para paginas internas.
function PageFrame({ eyebrow, title, children }) {
  // Devuelve cabecera interna y contenido recibido.
  return (
    // Fragment para agrupar sin crear un contenedor artificial.
    <>
      {/* Hero compacto para paginas interiores. */}
      <section className="inner-hero">
        {/* Etiqueta pequena de pagina. */}
        <p className="eyebrow">{eyebrow}</p>
        {/* Titulo principal de la pagina actual. */}
        <h1>{title}</h1>
      </section>
      {/* Renderizamos las secciones hijas de cada pagina. */}
      {children}
    </>
  );
}

// Componente de estadistica usado en el hero.
function Stat({ value, label }) {
  // Renderizamos numero destacado y descripcion.
  return (
    // Cada stat es un bloque pequeno.
    <div className="stat">
      {/* Valor grande. */}
      <strong>{value}</strong>
      {/* Texto explicativo. */}
      <span>{label}</span>
    </div>
  );
}

// Componente para tarjetas de beneficio.
function FeatureCard({ icon: Icon, title, text }) {
  // Renderizamos icono, titulo y descripcion.
  return (
    // Article ayuda semanticamente a representar una pieza independiente.
    <article className="feature-card reveal">
      {/* Icono recibido como componente. */}
      <Icon size={25} />
      {/* Titulo de la tarjeta. */}
      <h3>{title}</h3>
      {/* Explicacion breve. */}
      <p>{text}</p>
    </article>
  );
}

// Vista previa de servicios en Home.
function ServicesPreview() {
  // Mostramos tres servicios resumidos y enlace a pagina completa.
  return (
    // Seccion con fondo diferenciado.
    <section className="section services-preview">
      {/* Cabecera de la seccion. */}
      <div className="section-heading reveal">
        {/* Etiqueta pequena. */}
        <p className="eyebrow">Servicios</p>
        {/* Titulo comercial. */}
        <h2>Soluciones para cada fase de tu negocio.</h2>
        {/* Enlace a todos los servicios. */}
        <a href="#/servicios">Ver todos <ArrowRight size={17} /></a>
      </div>
      {/* Grid resumido de servicios. */}
      <div className="mini-service-grid">
        {/* Tomamos tres servicios para no saturar la Home. */}
        {services.slice(0, 3).map((service) => (
          // Reutilizamos tarjeta pequena.
          <article className="mini-service" key={service.title}>
            {/* Titulo del servicio. */}
            <h3>{service.title}</h3>
            {/* Texto breve del servicio. */}
            <p>{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

// Tarjeta completa de servicio.
function ServiceCard({ service }) {
  // Guardamos el icono en mayuscula porque React trata mayusculas como componentes.
  const Icon = service.icon;
  // Renderizamos el paquete comercial.
  return (
    // Article independiente para cada servicio.
    <article className="service-card reveal">
      {/* Icono superior. */}
      <Icon size={30} />
      {/* Nombre del servicio. */}
      <h3>{service.title}</h3>
      {/* Precio orientativo editable. */}
      <strong>{service.price}</strong>
      {/* Descripcion breve. */}
      <p>{service.text}</p>
      {/* Lista de beneficios incluidos. */}
      <ul>
        {/* Recorremos bullets concretos del servicio. */}
        {service.bullets.map((bullet) => (
          // Cada beneficio usa un check visual.
          <li key={bullet}><Check size={16} />{bullet}</li>
        ))}
      </ul>
    </article>
  );
}

// Componente para valores de Sobre nosotros.
function Value({ title, text }) {
  // Renderizamos una fila de valor.
  return (
    // Fila individual de valor.
    <div className="value-row">
      {/* Check circular. */}
      <Check size={18} />
      {/* Agrupamos titulo y texto. */}
      <div>
        {/* Titulo del valor. */}
        <h3>{title}</h3>
        {/* Texto explicativo. */}
        <p>{text}</p>
      </div>
    </div>
  );
}

// Componente de paso de proceso.
function Step({ number, title, text }) {
  // Renderizamos numero, titulo y texto.
  return (
    // Cada paso es una tarjeta pequena.
    <article className="step">
      {/* Numero del paso. */}
      <span>{number}</span>
      {/* Nombre del paso. */}
      <h3>{title}</h3>
      {/* Descripcion del paso. */}
      <p>{text}</p>
    </article>
  );
}

// Linea de contacto reutilizable.
function ContactLine({ icon: Icon, label, value }) {
  // Renderizamos una fila con icono y datos.
  return (
    // Contenedor de una via de contacto.
    <div className="contact-line">
      {/* Icono contextual. */}
      <Icon size={21} />
      {/* Agrupamos etiqueta y valor. */}
      <div>
        {/* Etiqueta pequena. */}
        <span>{label}</span>
        {/* Valor editable. */}
        <strong>{value}</strong>
      </div>
    </div>
  );
}

// CTA final compartido por Home.
function FinalCta() {
  // Renderizamos una banda final de conversion.
  return (
    // Seccion con fondo intenso.
    <section className="final-cta reveal">
      {/* Titulo directo. */}
      <h2>Hagamos que tu web trabaje como un comercial mas.</h2>
      {/* Texto de apoyo. */}
      <p>Reserva una reunion breve y te proponemos una estructura clara para vender tu oferta online.</p>
      {/* Enlace hacia contacto. */}
      <a className="primary-button light" href="#/contacto">Agendar llamada <CalendarDays size={18} /></a>
    </section>
  );
}

// Footer comun con enlaces y contacto.
function Footer() {
  // Devolvemos cierre de pagina con marca y enlaces.
  return (
    // Footer semantico de la web.
    <footer className="site-footer">
      {/* Marca en footer. */}
      <div>
        {/* Nombre del estudio. */}
        <strong>MesaWeb Studio</strong>
        {/* Texto corto de posicionamiento. */}
        <p>Webs modernas para restaurantes, marcas gastronomicas y negocios locales.</p>
      </div>
      {/* Datos de contacto temporales. */}
      <div>
        {/* Telefono editable. */}
        <span>+34 600 123 456</span>
        {/* Correo editable. */}
        <span>hola@mesawebstudio.com</span>
      </div>
    </footer>
  );
}
