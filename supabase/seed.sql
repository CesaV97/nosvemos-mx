-- ─── Seed: Packages ──────────────────────────────────────────────
INSERT INTO packages (id, display_name, price_mxn, max_photos, has_rsvp, has_wallet, has_gift_registry, has_dresscode, has_itinerary, features) VALUES
('light', 'Light', 999, 5, false, false, false, false, false,
  '["Invitación digital","Confirmación vía WhatsApp","Mensaje y frase personalizada","Cuenta regresiva al evento","Ubicación + horario","Galería de 5 fotos"]'),
('pass', 'Pass', 1250, 5, true, true, true, false, false,
  '["Todo lo del paquete Light","Control de invitados","Botón de confirmación digital","Descarga en Wallet (Apple / Android)","Mesas de regalos (Amazon / Liverpool)"]'),
('pass_plus', 'Pass Plus', 1650, 10, true, true, true, true, true,
  '["Todo lo del paquete Pass","Galería de 10 fotos","Dresscode + paleta de colores","Itinerario del evento","Control avanzado de invitados"]');

-- ─── Seed: Templates ─────────────────────────────────────────────
-- Boda
INSERT INTO templates (id, event_type, name, display_name, description, component_key) VALUES
('boda_elegancia_clasica', 'boda', 'elegancia_clasica', 'Elegancia Clásica', 'Sofisticación atemporal con detalles dorados', 'boda/EleganciaClasica'),
('boda_moderno_luxury', 'boda', 'moderno_luxury', 'Moderno Luxury', 'Contemporáneo y lujoso, líneas limpias', 'boda/ModernoLuxury'),
('boda_colorido_vibrante', 'boda', 'colorido_vibrante', 'Colorido Vibrante', 'Alegre y lleno de vida con colores brillantes', 'boda/ColoridoVibrante'),
('boda_vintage', 'boda', 'vintage', 'Vintage', 'Nostalgia romántica con toques artesanales', 'boda/Vintage'),
('boda_minimalista', 'boda', 'minimalista', 'Minimalista', 'Elegancia en la simplicidad', 'boda/Minimalista'),
('boda_complejo', 'boda', 'complejo', 'Complejo', 'Con fotos y animaciones espectaculares', 'boda/Complejo');

-- Quince
INSERT INTO templates (id, event_type, name, display_name, description, component_key) VALUES
('quince_princesa_glamour', 'quince', 'princesa_glamour', 'Princesa Glamour', 'Mágico y lleno de brillo y fantasía', 'quince/PrincesaGlamour'),
('quince_teen_moderno', 'quince', 'teen_moderno', 'Teen Moderno', 'Moderno y fresco para la quinceañera de hoy', 'quince/TeenModerno'),
('quince_apple_style', 'quince', 'apple_style', 'Apple Style', 'Minimalismo elegante al estilo tech-luxury', 'quince/AppleStyle'),
('quince_vintage', 'quince', 'vintage', 'Vintage', 'Romántico con detalles de época', 'quince/Vintage'),
('quince_complejo', 'quince', 'complejo', 'Complejo', 'Con fotos y animaciones espectaculares', 'quince/Complejo');

-- Cumpleaños / Eventos
INSERT INTO templates (id, event_type, name, display_name, description, component_key) VALUES
('cumple_fiesta_colorida', 'cumple_evento', 'fiesta_colorida', 'Fiesta Colorida', 'Festivo, alegre y lleno de energía', 'cumple/FiestaColorida'),
('cumple_minimalista_profesional', 'cumple_evento', 'minimalista_profesional', 'Minimalista Profesional', 'Para eventos corporativos y celebraciones elegantes', 'cumple/MinimalistaProfesional'),
('cumple_apple_style', 'cumple_evento', 'apple_style', 'Apple Style', 'Diseño limpio y sofisticado', 'cumple/AppleStyle'),
('cumple_complejo', 'cumple_evento', 'complejo', 'Complejo', 'Con fotos y animaciones espectaculares', 'cumple/Complejo');
