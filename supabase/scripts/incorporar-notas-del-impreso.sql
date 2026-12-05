-- Incorpora al panel las notas de archivo que faltaban en la primera carga.
-- Conserva cualquier registro existente con el mismo slug.
insert into public.articles
  (slug, title, category, excerpt, body, image_url, image_alt, page_number, read_time, featured, status, published_at)
values
  ('represa-vacas-kuchu-chiwalaki', 'La represa de Vacas acumula retrasos y su entrega se proyecta para 2027', 'Municipal',
    'El alcalde informó que la obra alcanzó el 56 % de avance y busca mejorar el acceso al riego de cinco comunidades.',
    'La represa Vacas Kuchu–Chiwalaki no cumplió el plazo de entrega previsto para abril de 2026. En una entrevista del 30 de noviembre, el alcalde Ramiro González señaló que la obra había alcanzado el 56 % de avance.

El alcalde proyectó que la construcción podría concluir entre marzo y abril de 2027. El proyecto busca mejorar el acceso al riego de cinco comunidades afectadas por la escasez de agua.',
    '/images/vacas/fotos/represa.webp', 'Terreno y caminos de la obra de la represa Vacas Kuchu–Chiwalaki', 6, '1 min', true, 'published', '2026-12-05T08:00:00-04:00'),
  ('el-pejerrey-sabores-de-vacas', 'Sabores de Vacas: el pejerrey, un tesoro gastronómico del municipio', 'Cultura',
    'El pescado de Acero Khocha se sirve con papa, quesillo y llajua. Su pesca depende del cuidado de la laguna.',
    'El pejerrey de Acero Khocha es uno de los sabores representativos de Vacas. Según el reportaje de Red Uno citado en el impreso, suele servirse con papa cocida, quesillo y llajua.

María Lourdes Valdivia explicó que la pesca se restringe temporalmente durante la veda para evitar el agotamiento del recurso antes de la Feria del Pescado.

La edición también recoge el caso de La Dorita, un emprendimiento junto a la laguna Pilahuito que vincula la producción agrícola con la comida que ofrece a visitantes.',
    '/images/vacas/fotos/cocina.webp', 'Una mujer presenta un plato de pejerrey con acompañamientos', 7, '1 min', false, 'published', '2026-12-05T08:00:00-04:00'),
  ('editorial-la-voz-de-vacas', 'Editorial: por qué nace La Voz de Vacas', 'Editorial',
    'Un periódico para escuchar a sus comunidades, contar sus logros y visibilizar sus necesidades.',
    'Vacas es un municipio de Cochabamba lleno de riqueza natural, tradición, cultura y gente trabajadora. Sin embargo, también enfrenta desafíos relacionados con el agua, la educación, la salud, los caminos y las oportunidades laborales.

Ante esta realidad, nace La Voz de Vacas, un periódico comprometido con informar, escuchar y dar visibilidad a las necesidades, logros y aspiraciones de sus comunidades. Su propósito es promover el diálogo, fortalecer la identidad local y contribuir al desarrollo del municipio mediante un periodismo responsable, claro y cercano a la población.',
    '/images/vacas/fotos/pueblo.webp', 'Vista del municipio de Vacas entre montañas', 2, '1 min', false, 'published', '2026-12-05T08:00:00-04:00')
on conflict (slug) do nothing;
