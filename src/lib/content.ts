import type { LocalizedText } from './i18n';

export type Division = 'design' | 'execution';
export type ProjectCategory = 'residential' | 'commercial' | 'hospitality';

export interface Project {
  slug: string;
  title: LocalizedText;
  location: LocalizedText;
  division: Division;
  category: ProjectCategory;
  description: LocalizedText;
  services: LocalizedText[];
  images: string[];
  imageKind: LocalizedText;
}

export interface Service {
  title: LocalizedText;
  description: LocalizedText;
}

export interface DivisionContent {
  title: LocalizedText;
  shortTitle: LocalizedText;
  eyebrow: string;
  description: LocalizedText;
  image: string;
  services: Service[];
}

export const contact = {
  email: 'archazgroup@gmail.com',
  phone: '+201012099396',
  whatsapp: '201012099396',
  instagram: 'https://www.instagram.com/archaz.group/',
  behance: 'https://www.behance.net/archaz',
  linkedin: 'https://www.linkedin.com/company/archaz-group/',
};

export const divisions: Record<Division, DivisionContent> = {
  design: {
    title: { ar: 'التصميم والخدمات المعمارية', en: 'Architecture & design' },
    shortTitle: { ar: 'نصمّم الفكرة.', en: 'We shape the idea.' },
    eyebrow: 'ARCHITECTURE & DESIGN',
    description: {
      ar: 'نحوّل احتياجك إلى رؤية واضحة. من التكوين المعماري وتوزيع المساحات، إلى الخامات والإضاءة والتفاصيل التي تمنح المكان شخصيته.',
      en: 'We translate your needs into a considered vision. From architectural form and spatial planning to the materials, lighting and details that give a place its character.',
    },
    image: '/images/design/MAHF_SzEbto.jpg',
    services: [
      { title: { ar: 'التصميم المعماري', en: 'Architectural design' }, description: { ar: 'دراسة الفكرة والكتل والواجهات، بعلاقة مدروسة بين المبنى ومحيطه.', en: 'Concepts, massing and facades that connect a building to its surroundings.' } },
      { title: { ar: 'التصميم الداخلي', en: 'Interior design' }, description: { ar: 'تخطيط المساحات واختيار الخامات والألوان والإضاءة، بما يناسب أسلوب الاستخدام.', en: 'Spatial planning, materials, color and lighting shaped around everyday use.' } },
      { title: { ar: 'اللاندسكيب والمساحات الخارجية', en: 'Landscape design' }, description: { ar: 'حدائق ومساحات خارجية تحقق التوازن بين الطبيعة والحركة والخصوصية.', en: 'Outdoor spaces that balance nature, circulation and privacy.' } },
      { title: { ar: 'الرسومات التنفيذية', en: 'Technical drawings' }, description: { ar: 'لوحات وتفاصيل معمارية وداخلية تساعد على نقل التصميم إلى الموقع.', en: 'Architectural and interior documentation that connects the design to the site.' } },
      { title: { ar: 'التصوّر ثلاثي الأبعاد', en: '3D visualization' }, description: { ar: 'رندرات وجولات بصرية تساعدك على فهم المساحة قبل بدء التنفيذ.', en: 'Architectural renders and visual walkthroughs to explore the space before construction.' } },
    ],
  },
  execution: {
    title: { ar: 'التنفيذ والأثاث', en: 'Fit-out & furniture' },
    shortTitle: { ar: 'ونتقن تنفيذها.', en: 'We bring it to life.' },
    eyebrow: 'FIT-OUT & FURNITURE',
    description: {
      ar: 'نربط التصميم بالتنفيذ، من متابعة الموقع والتشطيبات إلى الأثاث المصنّع حسب الطلب والأعمال الخشبية. اهتمام واحد بالمكان، في كل مرحلة.',
      en: 'We connect design to delivery, from site management and finishes to bespoke furniture and woodwork. One considered approach, throughout the process.',
    },
    image: '/images/execution/MAHZNvi04Is.jpg',
    services: [
      { title: { ar: 'إدارة الموقع والتنفيذ', en: 'Site management' }, description: { ar: 'متابعة مراحل العمل وتنسيق تفاصيل التنفيذ مع متطلبات المشروع.', en: 'Coordinating site work and execution details around the project requirements.' } },
      { title: { ar: 'التشطيبات والتجهيز الداخلي', en: 'Interior fit-out' }, description: { ar: 'تنفيذ التشطيبات وتجهيز المساحات السكنية والتجارية.', en: 'Interior finishes and fit-out for residential and commercial spaces.' } },
      { title: { ar: 'الأثاث حسب الطلب', en: 'Bespoke furniture' }, description: { ar: 'تصنيع قطع أثاث تتناسب مع أبعاد المساحة وطابع التصميم.', en: 'Furniture made to suit the dimensions and character of each space.' } },
      { title: { ar: 'الأعمال الخشبية والتجاليد', en: 'Joinery & wall cladding' }, description: { ar: 'تجاليد ووحدات تخزين وتفاصيل خشبية متكاملة مع التصميم الداخلي.', en: 'Wall cladding, storage and wood detailing integrated with the interior.' } },
      { title: { ar: 'التجهيزات التجارية', en: 'Retail environments' }, description: { ar: 'تجهيز المتاجر ومساحات العرض بما يعكس هوية النشاط.', en: 'Fit-out for shops and display spaces that reflect the brand.' } },
    ],
  },
};

export const projects: Project[] = [
  {
    slug: 'jonathan-villa',
    title: { ar: 'فيلا جوناثان', en: 'Jonathan Villa' },
    location: { ar: 'ميخاس، إسبانيا', en: 'Mijas, Spain' },
    division: 'design', category: 'residential',
    description: { ar: 'عمارة معاصرة بروح متوسطية. تلتقي الكتل البيضاء بالحجر والخشب، وتفتح المساحات الداخلية على الحديقة والمسبح في علاقة مستمرة بين الداخل والخارج.', en: 'Contemporary architecture with a Mediterranean spirit. White volumes meet stone and timber, while the interior opens onto a garden and pool, creating a continuous connection between indoors and out.' },
    services: [{ ar: 'تصميم معماري', en: 'Architectural design' }, { ar: 'لاندسكيب', en: 'Landscape' }, { ar: 'تصوّر ثلاثي الأبعاد', en: '3D visualization' }],
    images: ['/images/design/MAHWxtujk0M.jpg', '/images/design/MAHF_SzEbto.jpg', '/images/design/MAHF_TsLvGI.jpg', '/images/design/MAHWxlbf4UE.jpg', '/images/design/MAHWxicRUTI.jpg'],
    imageKind: { ar: 'تصوّر معماري ثلاثي الأبعاد', en: 'Architectural visualization' },
  },
  {
    slug: 'iprime-store',
    title: { ar: 'متجر آي برايم', en: 'I-PRIME Store' },
    location: { ar: 'مشروع تجاري', en: 'Retail project' },
    division: 'execution', category: 'commercial',
    description: { ar: 'تجهيز داخلي لمساحة تجارية، تتكامل فيه التجاليد الخشبية والإضاءة الخطية مع وحدات العرض. تفاصيل تنفيذية تمنح المكان إيقاعًا واضحًا وتجربة متماسكة.', en: 'A commercial fit-out where timber cladding and linear lighting meet custom display units. Carefully executed details create a clear rhythm and a cohesive retail experience.' },
    services: [{ ar: 'إدارة الموقع', en: 'Site management' }, { ar: 'تجهيز تجاري', en: 'Retail fit-out' }, { ar: 'أعمال خشبية', en: 'Joinery' }],
    images: ['/images/execution/MAHZNvi04Is.jpg', '/images/execution/MAHZN1Yc4mY.jpg', '/images/execution/MAHZNknXmU4.jpg', '/images/execution/MAHZNocAFGY.jpg', '/images/execution/MAHZN1oHRW4.jpg'],
    imageKind: { ar: 'صور من التنفيذ', en: 'Completed fit-out photography' },
  },
  {
    slug: 'beechwood-heights',
    title: { ar: 'بيتشوود هايتس', en: 'Beechwood Heights' },
    location: { ar: 'مارلو، المملكة المتحدة', en: 'Marlow, United Kingdom' },
    division: 'design', category: 'residential',
    description: { ar: 'منزل يجمع التكوين الكلاسيكي مع تفاصيل معاصرة. واجهات من الطوب، وأسقف مائلة، وفتحات زجاجية تربط المساحات السكنية بالمشهد الأخضر المحيط.', en: 'A residence bringing classical proportions together with contemporary detail. Brick facades, pitched roofs and generous glazing connect the living spaces to the surrounding landscape.' },
    services: [{ ar: 'تصميم واجهات', en: 'Exterior design' }, { ar: 'لاندسكيب', en: 'Landscape' }],
    images: ['/images/design/MAHYrPuC5jk.jpg', '/images/design/MAHYrJrI-jQ.jpg', '/images/design/MAHYrGxAPkI.jpg', '/images/design/MAHYrDzKw4E.jpg'],
    imageKind: { ar: 'تصوّر معماري ثلاثي الأبعاد', en: 'Architectural visualization' },
  },
  {
    slug: 'fahad-villa',
    title: { ar: 'فيلا فهد', en: 'Fahad Villa' },
    location: { ar: 'المملكة العربية السعودية', en: 'Saudi Arabia' },
    division: 'design', category: 'residential',
    description: { ar: 'كتل معمارية متدرجة، وخطوط رأسية تمنح الواجهة عمقًا وخصوصية. تتداخل الخامات الدافئة مع الإضاءة الليلية لصناعة حضور هادئ وواضح.', en: 'Stepped architectural volumes and vertical lines give the facade depth and privacy. Warm materials and evening lighting create a calm, distinctive presence.' },
    services: [{ ar: 'تصميم معماري', en: 'Architecture' }, { ar: 'تصميم خارجي', en: 'Exterior design' }],
    images: ['/images/design/MAHF_ZQYBKo.jpg', '/images/design/MAHF_XBxkpU.jpg', '/images/design/MAHF_VfZWRg.jpg', '/images/design/MAHF_eXi8cU.jpg'],
    imageKind: { ar: 'تصوّر معماري ثلاثي الأبعاد', en: 'Architectural visualization' },
  },
  {
    slug: 'sports-complex',
    title: { ar: 'المجمّع الرياضي', en: 'Sports Complex' },
    location: { ar: 'المغرب', en: 'Morocco' },
    division: 'design', category: 'commercial',
    description: { ar: 'وجهة متعددة الاستخدامات تجمع الرياضة والتسوّق واللقاءات اليومية. واجهات زجاجية وتكوينات معاصرة تعبّر عن الحركة والانفتاح على المدينة.', en: 'A mixed-use destination for sport, retail and everyday connection. Glazed facades and contemporary forms express movement and openness to the city.' },
    services: [{ ar: 'تصميم تجاري', en: 'Commercial design' }, { ar: 'تصميم واجهات', en: 'Facade design' }],
    images: ['/images/design/MAHF_XYoAeE.jpg', '/images/design/MAHF_dQ79BQ.jpg', '/images/design/MAHF_S8PVu8.jpg', '/images/design/MAHYsIStXBs.jpg'],
    imageKind: { ar: 'تصوّر معماري ثلاثي الأبعاد', en: 'Architectural visualization' },
  },
  {
    slug: 'saba-residence',
    title: { ar: 'منزل سابا', en: 'Saba Residence' },
    location: { ar: 'الكويت', en: 'Kuwait' },
    division: 'design', category: 'residential',
    description: { ar: 'مسكن بطابع دافئ، تحتضن فيه الأقواس والفناء والإضاءة الخافتة تفاصيل الحياة اليومية. لغة معمارية تعطي المكان خصوصيته وشخصيته.', en: 'A warm residence where arches, courtyard spaces and soft lighting frame everyday life. An architectural language that gives the home privacy and personality.' },
    services: [{ ar: 'تصميم معماري', en: 'Architecture' }, { ar: 'مساحات خارجية', en: 'Outdoor spaces' }],
    images: ['/images/design/MAHW2P5tLik.jpg', '/images/design/MAHW2BDMviU.jpg', '/images/design/MAHW2HIRzZg.jpg', '/images/design/MAHW2OBs62g.jpg', '/images/design/MAHW2BiSYLE.jpg'],
    imageKind: { ar: 'تصوّر معماري ثلاثي الأبعاد', en: 'Architectural visualization' },
  },
  {
    slug: 'hotel-rooftop',
    title: { ar: 'روف الفندق', en: 'Hotel Rooftop' },
    location: { ar: 'كينيا', en: 'Kenya' },
    division: 'design', category: 'hospitality',
    description: { ar: 'مساحة خارجية للضيافة، تصنع فيها الأقواس والإضاءة والمياه تجربة مختلفة فوق المدينة. مناطق للجلوس ومسارات تربط الأنشطة في مشهد واحد.', en: 'An outdoor hospitality space where arches, lighting and water create a distinct experience above the city. Seating areas and circulation connect the activities in one considered landscape.' },
    services: [{ ar: 'تصميم ضيافة', en: 'Hospitality design' }, { ar: 'لاندسكيب', en: 'Landscape' }],
    images: ['/images/design/MAHW2cY2Jrw.jpg', '/images/design/MAHW2X_4sCI.jpg', '/images/design/MAHW2dk7JGA.jpg'],
    imageKind: { ar: 'تصوّر معماري ثلاثي الأبعاد', en: 'Architectural visualization' },
  },
  {
    slug: 'marcos-apartment',
    title: { ar: 'شقة ماركوس', en: 'Marcos Apartment' },
    location: { ar: 'مشروع سكني', en: 'Residential project' },
    division: 'execution', category: 'residential',
    description: { ar: 'تنفيذ داخلي لمساحة سكنية يجمع تفاصيل الأسقف والإضاءة والتشطيبات مع الأثاث. صور من المشروع كما وردت في بورتفوليو التنفيذ.', en: 'A residential interior fit-out bringing ceiling details, lighting and finishes together with furniture. Project photography as presented in the execution portfolio.' },
    services: [{ ar: 'تشطيبات داخلية', en: 'Interior fit-out' }, { ar: 'إدارة الموقع', en: 'Site management' }],
    images: ['/images/execution/MAHZHNcddQ4.jpg', '/images/execution/MAHZHDyl6IQ.jpg'],
    imageKind: { ar: 'صور من التنفيذ ضمن صفحات البورتفوليو', en: 'Completed-project portfolio pages' },
  },
  {
    slug: 'villa-dressing-room',
    title: { ar: 'غرفة ملابس فيلا', en: 'Villa Dressing Room' },
    location: { ar: 'أثاث وأعمال خشبية', en: 'Furniture & joinery' },
    division: 'execution', category: 'residential',
    description: { ar: 'وحدات تخزين وتجهيز غرفة ملابس، بتقسيمات داخلية وتفاصيل خشبية وإضاءة مدمجة. نموذج للأعمال المعروضة في بورتفوليو أركاز.', en: 'Dressing-room cabinetry with considered storage, timber detailing and integrated lighting. An example of the joinery presented in the ARCHAZ portfolio.' },
    services: [{ ar: 'أثاث حسب الطلب', en: 'Bespoke furniture' }, { ar: 'وحدات تخزين', en: 'Fitted storage' }],
    images: ['/images/execution/MAHZHFVzY4U.jpg'],
    imageKind: { ar: 'صور من التنفيذ ضمن صفحة البورتفوليو', en: 'Completed-project portfolio page' },
  },
];

export const categoryLabels: Record<ProjectCategory, LocalizedText> = {
  residential: { ar: 'سكني', en: 'Residential' },
  commercial: { ar: 'تجاري', en: 'Commercial' },
  hospitality: { ar: 'ضيافة', en: 'Hospitality' },
};

export const steps = [
  { title: { ar: 'نسمع فكرتك', en: 'We listen' }, description: { ar: 'نفهم احتياجك، وطبيعة المكان، وما تتطلع إليه.', en: 'Your needs, your space and what you want it to become.' } },
  { title: { ar: 'نطوّر الرؤية', en: 'We explore' }, description: { ar: 'نترجم الأفكار إلى تصميم وخامات وتفاصيل واضحة.', en: 'Ideas become a design language, materials and considered details.' } },
  { title: { ar: 'نبني التفاصيل', en: 'We craft' }, description: { ar: 'نربط الرسومات بالتنفيذ والأثاث والأعمال الخشبية.', en: 'Drawings connect with fit-out, furniture and joinery.' } },
  { title: { ar: 'تعيش المساحة', en: 'You experience' }, description: { ar: 'مكان يعكس رؤيتك ويخدم استخدامك اليومي.', en: 'A place that reflects your vision and supports everyday life.' } },
];
