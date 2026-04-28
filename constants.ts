export interface NegationTheory {
  title: string;
  rule: string;
  example: string;
}

export interface NegativeQuestion {
  id: string;
  prompt: string;
  choices: string[];
  target: string;
  translation: string;
}

export const NEGATION_THEORY: NegationTheory[] = [
  {
    title: "Basic Negation",
    rule: "In Spanish, to make a sentence negative, simply place 'NO' before the conjugated verb.",
    example: "Yo trabajo -> Yo NO trabajo."
  },
  {
    title: "Negative Words",
    rule: "You can also use words like 'Nunca' (Never), 'Nada' (Nothing), or 'Nadie' (Nobody).",
    example: "Él nunca come carne."
  }
];

export const NEGATIVE_QUESTIONS: NegativeQuestion[] = [
  { id: '1', prompt: 'Yo ___ hablo inglés.', choices: ['no', 'si'], target: 'no', translation: 'Ես չեմ խոսում անգլերեն:' },
  { id: '2', prompt: 'Él ___ tiene dinero.', choices: ['no', 'nada'], target: 'no', translation: 'Նա փող չունի:' },
  { id: '3', prompt: 'Nosotros ___ comemos pizza.', choices: ['no', 'nadie'], target: 'no', translation: 'Մենք պիցցա չենք ուտում:' },
  { id: '4', prompt: 'María ___ estudia hoy.', choices: ['no', 'nunca'], target: 'no', translation: 'Մարիան այսօր չի սովորում:' },
  { id: '5', prompt: 'Ellos ___ viajan en avión.', choices: ['no', 'si'], target: 'no', translation: 'Նրանք ինքնաթիռով չեն ճամփորդում:' },
  { id: '6', prompt: 'Tú ___ eres médico.', choices: ['no', 'nadie'], target: 'no', translation: 'Դու բժիշկ չես:' },
  { id: '7', prompt: 'Usted ___ vive aquí.', choices: ['no', 'nada'], target: 'no', translation: 'Դուք այստեղ չեք ապրում:' },
  { id: '8', prompt: 'Mi perro ___ corre en el parque.', choices: ['no', 'nunca'], target: 'no', translation: 'Իմ շունը չի վազում այգում:' },
  { id: '9', prompt: 'Vosotros ___ tenéis hambre.', choices: ['no', 'si'], target: 'no', translation: 'Դուք սոված չեք:' },
  { id: '10', prompt: 'El coche ___ funciona.', choices: ['no', 'nadie'], target: 'no', translation: 'Մեքենան չի աշխատում (սարքին չէ):' },
  { id: '11', prompt: 'Yo ___ quiero café.', choices: ['no', 'nada'], target: 'no', translation: 'Ես սուրճ չեմ ուզում:' },
  { id: '12', prompt: 'Ella ___ baila bien.', choices: ['no', 'si'], target: 'no', translation: 'Նա լավ չի պարում:' },
  { id: '13', prompt: 'Nosotros ___ sabemos la verdad.', choices: ['no', 'nada'], target: 'no', translation: 'Մենք ճշմարտությունը չգիտենք:' },
  { id: '14', prompt: 'Pedro ___ juega al tenis.', choices: ['no', 'nunca'], target: 'no', translation: 'Պեդրոն թենիս չի խաղում:' },
  { id: '15', prompt: 'Tu plan ___ es bueno.', choices: ['no', 'nadie'], target: 'no', translation: 'Քո պլանը լավը չէ:' }
];

export const ASSETS = {
  ERNESTO: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=800&auto=format&fit=crop'
};
