
import { Translation } from './types';

export interface ExtendedTranslation extends Translation {
  filterAll: string;
  filterMonuments: string;
  filterDocuments: string;
  btnKnowMore: string;
  btnReadDoc: string;
  labelLocation: string;
  labelConservation: string;
  labelPubDate: string;
  paymentTitle: string;
  paymentSubtitle: string;
  bankDetails: string;
  bankName: string;
  accountNumber: string;
  iban: string;
  uploadProof: string;
  submitPayment: string;
  paymentSuccess: string;
  close: string;
  heritageItems: Record<string, { title: string, desc: string, location?: string, conservation?: string }>;
  adminAddHeritage: string;
  adminEditHeritage: string;
  adminAddTour: string;
  adminEditTour: string;
  adminManageUsers: string;
  adminPricingPromo: string;
  tourTitleLabel: string;
  tourUrlLabel: string;
  tourDescriptionLabel: string;
  tourBtnLabel: string;
  adminHeritageList: string;
  adminTourList: string;
  adminPendingPayments: string;
  adminApprove: string;
  adminReject: string;
  adminViewProof: string;
  adminPricingConfig: string;
}

export const translations: Record<'pt' | 'en', ExtendedTranslation> = {
  pt: {
    navHome: 'Início',
    navAcervos: 'Acervos',
    nav3D: 'Conteúdo 3D',
    navPricing: 'Preçário',
    navAbout: 'Sobre Nós',
    navLogin: 'Entrar',
    navAdmin: 'Gestão',
    heroTitle: 'Preservando o Passado, Digitalizando o Futuro',
    heroSub: 'Explore os monumentos e documentos históricos de Angola em 360° e Realidade Virtual.',
    freeBadge: 'Grátis',
    premiumBadge: 'Premium',
    planDaily: 'Diário',
    planMonthly: 'Mensal',
    planAnnual: 'Anual',
    savePercent: 'Economize 25%',
    ctaExplore: 'Começar Exploração',
    ctaSubscribe: 'Assinar Agora',
    descDigital: 'Digitalização 3D de alta precisão.',
    filterAll: 'Tudo',
    filterMonuments: 'Monumentos',
    filterDocuments: 'Documentos',
    btnKnowMore: 'Conhecer',
    btnReadDoc: 'Ler Documento',
    labelLocation: 'Localização',
    labelConservation: 'Local de Conservação',
    labelPubDate: 'Data de Publicação',
    paymentTitle: 'Finalizar Subscrição',
    paymentSubtitle: 'Efetue a transferência e anexe o comprovativo.',
    bankDetails: 'Dados para Pagamento',
    bankName: 'Banco: BFA (Banco de Fomento Angola)',
    accountNumber: 'Conta: 123456789',
    iban: 'IBAN: AO06 0006 0000 1234 5678 9012 3',
    uploadProof: 'Submeter Comprovativo (PDF/JPG)',
    submitPayment: 'Confirmar Pagamento',
    paymentSuccess: 'Comprovativo enviado! Aguarde a validação.',
    close: 'Fechar',
    heritageItems: {
      '1': { title: 'Fortaleza de São Miguel', desc: 'Símbolo histórico de Luanda e antiga sede do governo colonial.', location: 'Luanda, Ilha de Luanda', conservation: 'In Situ' },
      '2': { title: 'Constituição de Angola', desc: 'Digitalização integral da Lei Fundamental da República de Angola.', location: 'Luanda', conservation: 'Arquivo Nacional de Angola' },
      '4': { title: 'Palácio de Ferro', desc: 'Magnífica estrutura de ferro em Luanda, atribuída a Gustave Eiffel.', location: 'Rua Major Kanhangulo, Luanda', conservation: 'In Situ' },
      '5': { title: 'Cristo Rei (Lubango)', desc: 'Estátua icónica inspirada no Cristo Redentor, situada na Huíla.', location: 'Serra da Chela, Lubango', conservation: 'In Situ' },
      '6': { title: 'Arquivos do Reino do Congo', desc: 'Manuscritos raros que detalham a diplomacia do antigo Reino.', location: 'Mbanza Kongo', conservation: 'Museu dos Reis do Congo' },
      '7': { title: 'Fenda da Tundavala', desc: 'Abismo espectacular na Serra da Chela, província da Huíla.', location: 'Lubango, Huíla', conservation: 'Património Natural' },
      'tour-1': { title: 'Museu Nacional da Escravatura', desc: 'Visita virtual ao museu que preserva a memória da escravatura em Angola.' }
    },
    adminAddHeritage: 'Novo Acervo',
    adminEditHeritage: 'Editar Acervo',
    adminAddTour: 'Novo Conteúdo 3D',
    adminEditTour: 'Editar Conteúdo 3D',
    adminManageUsers: 'Gestão de Usuários',
    adminPricingPromo: 'Preçário e Promoções',
    tourTitleLabel: 'Título da Experiência',
    tourUrlLabel: 'URL do Visualizador',
    tourDescriptionLabel: 'Descrição Breve',
    tourBtnLabel: 'Guardar Conteúdo 3D',
    adminHeritageList: 'Lista de Acervos',
    adminTourList: 'Lista de Tours 3D',
    adminPendingPayments: 'Aprovação de Planos',
    adminApprove: 'Aprovar',
    adminReject: 'Rejeitar',
    adminViewProof: 'Ver Comprovativo',
    adminPricingConfig: 'Configuração de Preços'
  },
  en: {
    navHome: 'Home',
    navAcervos: 'Collections',
    nav3D: '3D Content',
    navPricing: 'Pricing',
    navAbout: 'About Us',
    navLogin: 'Login',
    navAdmin: 'Admin',
    heroTitle: 'Preserving the Past, Digitizing the Future',
    heroSub: 'Explore Angola\'s monuments and historical documents in 360° and Virtual Reality.',
    freeBadge: 'Free',
    premiumBadge: 'Premium',
    planDaily: 'Daily',
    planMonthly: 'Monthly',
    planAnnual: 'Annual',
    savePercent: 'Save 25%',
    ctaExplore: 'Start Exploring',
    ctaSubscribe: 'Subscribe Now',
    descDigital: 'High precision 3D scanning.',
    filterAll: 'All',
    filterMonuments: 'Monuments',
    filterDocuments: 'Documents',
    btnKnowMore: 'Discover',
    btnReadDoc: 'Read Document',
    labelLocation: 'Location',
    labelConservation: 'Conservation Site',
    labelPubDate: 'Publication Date',
    paymentTitle: 'Complete Subscription',
    paymentSubtitle: 'Make the transfer and attach the proof.',
    bankDetails: 'Payment Details',
    bankName: 'Bank: BFA (Banco de Fomento Angola)',
    accountNumber: 'Account: 123456789',
    iban: 'IBAN: AO06 0006 0000 1234 5678 9012 3',
    uploadProof: 'Upload Proof (PDF/JPG)',
    submitPayment: 'Confirm Payment',
    paymentSuccess: 'Proof submitted! Awaiting validation.',
    close: 'Close',
    heritageItems: {
      '1': { title: 'Saint Michael Fortress', desc: 'Historical symbol of Luanda and former seat of colonial government.', location: 'Luanda, Luanda Island', conservation: 'In Situ' },
      '2': { title: 'Angolan Constitution', desc: 'Full digital scan of the Fundamental Law of the Republic.', location: 'Luanda', conservation: 'Angola National Archive' },
      '4': { title: 'Iron Palace', desc: 'Magnificent iron structure in Luanda, attributed to Gustave Eiffel.', location: 'Rua Major Kanhangulo, Luanda', conservation: 'In Situ' },
      '5': { title: 'Christ the King', desc: 'Iconic statue inspired by Christ the Redeemer, located in Huíla.', location: 'Chela Range, Lubango', conservation: 'In Situ' },
      '6': { title: 'Kingdom of Congo Archives', desc: 'Rare manuscripts detailing ancient Kingdom diplomacy.', location: 'Mbanza Kongo', conservation: 'Museum of the Kings of Congo' },
      '7': { title: 'Tundavala Gap', desc: 'Spectacular abyss in the Chela Mountains, Huíla province.', location: 'Lubango, Huíla', conservation: 'Natural Heritage' },
      'tour-1': { title: 'National Museum of Slavery', desc: 'Virtual tour of the museum preserving the memory of slavery in Angola.' }
    },
    adminAddHeritage: 'New Heritage',
    adminEditHeritage: 'Edit Heritage',
    adminAddTour: 'New 3D Content',
    adminEditTour: 'Edit 3D Content',
    adminManageUsers: 'User Management',
    adminPricingPromo: 'Pricing & Promotions',
    tourTitleLabel: 'Experience Title',
    tourUrlLabel: 'Viewer URL',
    tourDescriptionLabel: 'Short Description',
    tourBtnLabel: 'Save 3D Content',
    adminHeritageList: 'Heritage List',
    adminTourList: '3D Tour List',
    adminPendingPayments: 'Plan Approvals',
    adminApprove: 'Approve',
    adminReject: 'Reject',
    adminViewProof: 'View Proof',
    adminPricingConfig: 'Pricing Configuration'
  }
};
