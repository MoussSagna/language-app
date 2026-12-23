import { exerciseSchema, validateCurriculum, type Exercise } from "@/content/schema";

const validation = { minimumScore: 0.8, requiredSkills: ["lecture", "interaction"] };

export const level1 = {
  id: "level-1", rank: 1, title: "Débutant",
  descriptionFr: "Lire le hangeul et échanger dans des situations familières.",
  objectives: ["Lire des syllabes simples", "Se présenter en style poli"],
  unitIds: ["unit-level1-first-meetings", "unit-level1-people-objects"],
  topikTargets: ["topik-i-1"], validation, contentVersion: "1.0.0",
};

export const unit1 = {
  id: "unit-level1-first-meetings", levelId: level1.id, order: 1,
  title: "Sons et premières rencontres",
  objectives: ["Lire des syllabes simples", "Choisir une salutation adaptée", "Se présenter en quatre échanges guidés"],
  lessonIds: ["l1-vowels", "l1-syllables", "l1-greetings", "l1-name", "l1-intro-dialogue"],
  requiredLessonIds: ["l1-vowels", "l1-syllables", "l1-greetings", "l1-name", "l1-intro-dialogue"],
  prerequisiteUnitIds: [], vocabularyIds: ["word-annyeonghaseyo", "word-goodbye-go", "word-goodbye-stay", "word-i-polite", "word-name", "word-student", "word-meet", "word-glad"],
  grammarRuleIds: ["grammar-copula-polite"], checkpointExerciseIds: ["ex-unit1-check-1", "ex-unit1-check-2", "ex-unit1-check-3", "ex-unit1-check-4", "ex-unit1-check-5"], validation,
};

export const unit2 = {
  id: "unit-level1-people-objects", levelId: level1.id, order: 2,
  title: "Personnes et objets", objectives: ["Identifier des personnes et objets et dire où ils se trouvent."],
  lessonIds: [], requiredLessonIds: [], prerequisiteUnitIds: [unit1.id], vocabularyIds: [], grammarRuleIds: [], checkpointExerciseIds: [], validation,
};

export const examples = [
  { id: "example-greeting-01", korean: "안녕하세요.", translationFr: "Bonjour.", contextFr: "Salutation polie dans une rencontre.", register: "polite" },
  { id: "example-goodbye-01", korean: "안녕히 가세요.", translationFr: "Au revoir. (à la personne qui part)", contextFr: "La personne à qui l’on parle s’en va.", register: "polite" },
  { id: "example-goodbye-02", korean: "안녕히 계세요.", translationFr: "Au revoir. (à la personne qui reste)", contextFr: "La personne qui parle part.", register: "polite" },
  { id: "example-self-intro-01", korean: "저는 학생이에요.", translationFr: "Je suis étudiant ou étudiante.", contextFr: "Se présenter avec la copule polie après un nom terminé par une consonne.", register: "polite" },
  { id: "example-self-intro-02", korean: "저는 민수예요.", translationFr: "Je suis Minsu.", contextFr: "Se présenter avec la copule polie après un nom terminé par une voyelle.", register: "polite" },
  { id: "example-dialogue-01", korean: "안녕하세요. 저는 민수예요. 만나서 반가워요.", translationFr: "Bonjour. Je suis Minsu. Ravi de faire votre connaissance.", contextFr: "Présentation guidée entre deux personnes.", register: "polite" },
];

export const grammarRules = [{
  id: "grammar-copula-polite", title: "이에요 / 예요", levelId: level1.id,
  explanationFr: "La copule polie courante s’emploie après un nom. La forme dépend de la finale du nom.",
  formation: ["Nom terminé par consonne + 이에요", "Nom terminé par voyelle + 예요"],
  functionFr: ["Identifier ou présenter une personne ou une chose."],
  restrictionsFr: ["S’emploie après un nom ; ce n’est pas une terminaison verbale générale."],
  commonErrorsFr: ["Choisir la forme d’après la finale du nom."],
  exampleIds: ["example-self-intro-01", "example-self-intro-02"], prerequisiteRuleIds: [],
  sourceNotes: ["Règle reprise du curriculum ; relecture linguistique requise avant publication."], reviewStatus: "review-needed",
}];

export const vocabulary = [
  { id: "word-annyeonghaseyo", lemma: "안녕하세요", translations: [{ language: "fr", text: "bonjour" }], partOfSpeech: "expression", topics: ["salutations"], levelId: level1.id, exampleIds: ["example-greeting-01"], tags: ["unité-1"], collocations: [], usageNotesFr: ["Salutation polie."], sourceNote: "Curriculum TOPIK I, unité 1." },
  { id: "word-goodbye-go", lemma: "안녕히 가세요", translations: [{ language: "fr", text: "au revoir, à la personne qui part" }], partOfSpeech: "expression", topics: ["salutations"], levelId: level1.id, exampleIds: ["example-goodbye-01"], tags: ["unité-1"], collocations: [], usageNotesFr: ["La personne à qui l’on parle part."], sourceNote: "Curriculum TOPIK I, unité 1." },
  { id: "word-goodbye-stay", lemma: "안녕히 계세요", translations: [{ language: "fr", text: "au revoir, à la personne qui reste" }], partOfSpeech: "expression", topics: ["salutations"], levelId: level1.id, exampleIds: ["example-goodbye-02"], tags: ["unité-1"], collocations: [], usageNotesFr: ["La personne qui parle part."], sourceNote: "Curriculum TOPIK I, unité 1." },
  { id: "word-i-polite", lemma: "저", translations: [{ language: "fr", text: "je, moi (poli)" }], partOfSpeech: "pronom", topics: ["identité"], levelId: level1.id, exampleIds: ["example-self-intro-01"], tags: ["unité-1"], collocations: [], usageNotesFr: ["Forme polie utilisée dans les exemples de présentation."], sourceNote: "Curriculum TOPIK I, unité 1." },
  { id: "word-name", lemma: "이름", translations: [{ language: "fr", text: "nom, prénom" }], partOfSpeech: "nom", topics: ["identité"], levelId: level1.id, exampleIds: ["example-self-intro-02"], tags: ["unité-1"], collocations: [], usageNotesFr: [], sourceNote: "Curriculum TOPIK I, unité 1." },
  { id: "word-student", lemma: "학생", translations: [{ language: "fr", text: "étudiant, étudiante" }], partOfSpeech: "nom", topics: ["identité"], levelId: level1.id, exampleIds: ["example-self-intro-01"], tags: ["unité-1"], collocations: [], usageNotesFr: [], sourceNote: "Curriculum TOPIK I, unité 1." },
  { id: "word-meet", lemma: "만나다", translations: [{ language: "fr", text: "rencontrer" }], partOfSpeech: "verbe", topics: ["rencontres"], levelId: level1.id, exampleIds: ["example-dialogue-01"], tags: ["unité-1"], collocations: [], usageNotesFr: [], sourceNote: "Curriculum TOPIK I, unité 1." },
  { id: "word-glad", lemma: "반갑다", translations: [{ language: "fr", text: "être ravi de faire connaissance" }], partOfSpeech: "adjectif-verbe", topics: ["rencontres"], levelId: level1.id, exampleIds: ["example-dialogue-01"], tags: ["unité-1"], collocations: [], usageNotesFr: ["Apparaît dans la formule de présentation 만나서 반가워요."], sourceNote: "Curriculum TOPIK I, unité 1." },
];

const section = (id: string, kind: "context" | "explanation" | "examples" | "practice" | "recap", heading: string, bodyFr: string, exampleIds: string[] = [], exerciseIds: string[] = []) => ({ id, kind, heading, bodyFr, exampleIds, exerciseIds });
const baseLesson = { unitId: unit1.id, levelId: level1.id, required: true, grammarRuleIds: [] as string[], estimatedMinutes: 8, validation, contentVersion: "1.0.0", editorialStatus: "review-needed" as const };

export const lessons = [
  { ...baseLesson, id: "l1-vowels", order: 1, title: "Les sons du hangeul", objectives: ["Reconnaître et nommer les voyelles et consonnes étudiées."], sections: [section("l1-vowels-context", "context", "Un alphabet à découvrir", "Le hangeul associe des consonnes et des voyelles dans des blocs syllabiques. Observe les formes et lis-les à voix haute."), section("l1-vowels-practice", "practice", "Repérer les signes", "Lis chaque signe lentement et distingue les voyelles des consonnes.", [], ["ex-vowels-1", "ex-vowels-2", "ex-vowels-3", "ex-vowels-4"])], vocabularyIds: [], exerciseIds: ["ex-vowels-1", "ex-vowels-2", "ex-vowels-3", "ex-vowels-4"] },
  { ...baseLesson, id: "l1-syllables", order: 2, title: "Former et lire des syllabes", objectives: ["Lire au moins huit syllabes CV ou CVC avec les sons travaillés."], sections: [section("l1-syllables-explain", "explanation", "Assembler les sons", "Une syllabe coréenne s’écrit en bloc. Lis d’abord la consonne initiale, puis la voyelle ; certaines syllabes ont aussi une consonne finale."), section("l1-syllables-practice", "practice", "Lire des blocs", "Décompose chaque bloc en sons avant de le prononcer.", [], ["ex-syllables-1", "ex-syllables-2", "ex-syllables-3", "ex-syllables-4"])], vocabularyIds: [], exerciseIds: ["ex-syllables-1", "ex-syllables-2", "ex-syllables-3", "ex-syllables-4"] },
  { ...baseLesson, id: "l1-greetings", order: 3, title: "Saluer selon la situation", objectives: ["Choisir une salutation adaptée dans trois situations de rencontre ou de départ."], sections: [section("l1-greetings-context", "context", "Rencontrer et se quitter", "Les expressions de départ changent selon que l’interlocuteur part ou reste."), section("l1-greetings-examples", "examples", "Écouter le contexte", "Lis les deux expressions de départ et repère qui quitte le lieu.", ["example-greeting-01", "example-goodbye-01", "example-goodbye-02"]), section("l1-greetings-practice", "practice", "Choisir la bonne expression", "Associe la situation à la formule polie.", [], ["ex-greetings-1", "ex-greetings-2", "ex-greetings-3", "ex-greetings-4"])], vocabularyIds: ["word-annyeonghaseyo", "word-goodbye-go", "word-goodbye-stay"], exerciseIds: ["ex-greetings-1", "ex-greetings-2", "ex-greetings-3", "ex-greetings-4"] },
  { ...baseLesson, id: "l1-name", order: 4, title: "Dire qui l’on est", objectives: ["Produire trois phrases d’identité avec 이에요 ou 예요."], grammarRuleIds: ["grammar-copula-polite"], sections: [section("l1-name-explain", "explanation", "La copule après un nom", "Après un nom terminé par une consonne, utilise 이에요. Après un nom terminé par une voyelle, utilise 예요.", ["example-self-intro-01", "example-self-intro-02"]), section("l1-name-practice", "practice", "Se présenter", "Complète une phrase d’identité avec la forme donnée dans les exemples.", [], ["ex-name-1", "ex-name-2", "ex-name-3", "ex-name-4"])], vocabularyIds: ["word-name", "word-student"], exerciseIds: ["ex-name-1", "ex-name-2", "ex-name-3", "ex-name-4"] },
  { ...baseLesson, id: "l1-intro-dialogue", order: 5, title: "Une première présentation", objectives: ["Tenir une présentation guidée de quatre échanges en style poli."], sections: [section("l1-dialogue-context", "context", "Faire connaissance", "Salue ton interlocuteur, dis ton nom et réponds à la présentation.", ["example-dialogue-01"]), section("l1-dialogue-practice", "practice", "Préparer les échanges", "Lis la présentation modèle, puis entraîne-toi à la reprendre avec ton propre nom.", ["example-dialogue-01"], ["ex-dialogue-1", "ex-dialogue-2", "ex-dialogue-3"])], vocabularyIds: ["word-i-polite", "word-annyeonghaseyo", "word-name", "word-meet", "word-glad"], exerciseIds: ["ex-dialogue-1", "ex-dialogue-2", "ex-dialogue-3"] },
];

export const exercises = [
  { id: "ex-vowels-1", type: "multiple-choice", prompt: "Quel signe est une voyelle dans la série étudiée ?", contentRefs: ["l1-vowels"], difficulty: 1, estimatedSeconds: 20, tags: ["hangeul"], payload: { options: [{ id: "o1", text: "ㅏ" }, { id: "o2", text: "ㄱ" }], correctOptionId: "o1", explanationFr: "ㅏ est une voyelle." } },
  { id: "ex-syllables-1", type: "short-answer", prompt: "Lis le bloc 가, puis écris sa transcription latine simplifiée.", contentRefs: ["l1-syllables"], difficulty: 1, estimatedSeconds: 20, tags: ["hangeul"], payload: { acceptedAnswers: ["ga"], normalization: ["trim", "unicode-nfc"], explanationFr: "Le bloc 가 associe ㄱ et ㅏ. La transcription latine simplifiée est ga." } },
  { id: "ex-greetings-1", type: "multiple-choice", prompt: "Tu arrives et salues poliment une personne. Que dis-tu ?", contentRefs: ["word-annyeonghaseyo"], difficulty: 1, estimatedSeconds: 20, tags: ["salutations"], payload: { options: [{ id: "o1", text: "안녕하세요." }, { id: "o2", text: "안녕히 가세요." }], correctOptionId: "o1", explanationFr: "안녕하세요 est la salutation polie de rencontre." } },
  { id: "ex-name-1", type: "fill-blank", prompt: "Complète la présentation : 저는 학생___", contentRefs: ["grammar-copula-polite"], difficulty: 1, estimatedSeconds: 30, tags: ["identité"], payload: { template: "저는 학생{{gap1}}", gaps: [{ id: "gap1", acceptedAnswers: ["이에요"] }], explanationFr: "학생 se termine par une consonne : on emploie 이에요." } },
  { id: "ex-dialogue-1", type: "translation", prompt: "Que signifie 만나서 반가워요 ?", contentRefs: ["word-glad"], difficulty: 1, estimatedSeconds: 30, tags: ["présentation"], payload: { direction: "ko-fr", context: "Formule polie lors d’une rencontre", acceptedAnswers: ["ravi de faire votre connaissance", "heureux de vous rencontrer", "ravi de vous rencontrer", "enchanté", "enchantée", "content de vous rencontrer"], normalization: ["trim", "ignore-final-punctuation"] } },
  { id: "ex-vowels-2", type: "multiple-choice", prompt: "Quel signe est une consonne ?", contentRefs: ["l1-vowels"], difficulty: 1, estimatedSeconds: 20, tags: ["hangeul"], payload: { options: [{ id: "o1", text: "ㄴ" }, { id: "o2", text: "ㅗ" }], correctOptionId: "o1", explanationFr: "ㄴ est une consonne (n). ㅗ est une voyelle (o)." } },
  { id: "ex-vowels-3", type: "short-answer", prompt: "Écris la transcription latine de la voyelle ㅏ.", contentRefs: ["l1-vowels"], difficulty: 1, estimatedSeconds: 20, tags: ["hangeul"], payload: { acceptedAnswers: ["a"], normalization: ["trim", "unicode-nfc"], explanationFr: "ㅏ se lit a." } },
  { id: "ex-vowels-4", type: "multiple-choice", prompt: "Quelle voyelle se lit « o » ?", contentRefs: ["l1-vowels"], difficulty: 1, estimatedSeconds: 20, tags: ["hangeul"], payload: { options: [{ id: "o1", text: "ㅜ" }, { id: "o2", text: "ㅗ" }, { id: "o3", text: "ㅓ" }], correctOptionId: "o2", explanationFr: "ㅗ se lit o, ㅜ se lit u et ㅓ se lit eo." } },
  { id: "ex-syllables-2", type: "short-answer", prompt: "Écris la transcription latine du bloc 나.", contentRefs: ["l1-syllables"], difficulty: 1, estimatedSeconds: 20, tags: ["hangeul"], payload: { acceptedAnswers: ["na"], normalization: ["trim", "unicode-nfc"], explanationFr: "ㄴ + ㅏ donne 나, qui se lit na." } },
  { id: "ex-syllables-3", type: "multiple-choice", prompt: "Quel bloc se lit « mo » ?", contentRefs: ["l1-syllables"], difficulty: 1, estimatedSeconds: 20, tags: ["hangeul"], payload: { options: [{ id: "o1", text: "무" }, { id: "o2", text: "마" }, { id: "o3", text: "모" }], correctOptionId: "o3", explanationFr: "ㅁ + ㅗ donne 모. 무 se lit mu et 마 se lit ma." } },
  { id: "ex-syllables-4", type: "short-answer", prompt: "Écris la transcription latine du bloc 산.", contentRefs: ["l1-syllables"], difficulty: 1, estimatedSeconds: 20, tags: ["hangeul"], payload: { acceptedAnswers: ["san"], normalization: ["trim", "unicode-nfc"], explanationFr: "ㅅ + ㅏ + ㄴ en finale donne 산, qui se lit san." } },
  { id: "ex-greetings-2", type: "multiple-choice", prompt: "Tu pars et ton ami reste au café. Que lui dis-tu ?", contentRefs: ["word-goodbye-stay"], difficulty: 1, estimatedSeconds: 20, tags: ["salutations"], payload: { options: [{ id: "o1", text: "안녕히 가세요." }, { id: "o2", text: "안녕히 계세요." }], correctOptionId: "o2", explanationFr: "Celui qui part dit 안녕히 계세요 à la personne qui reste." } },
  { id: "ex-greetings-3", type: "translation", prompt: "Que signifie 안녕하세요 ?", contentRefs: ["word-annyeonghaseyo"], difficulty: 1, estimatedSeconds: 30, tags: ["salutations"], payload: { direction: "ko-fr", context: "Salutation polie", acceptedAnswers: ["bonjour", "salut"], normalization: ["trim", "ignore-final-punctuation"], explanationFr: "안녕하세요 est la salutation polie : bonjour." } },
  { id: "ex-greetings-4", type: "fill-blank", prompt: "Ton interlocuteur s’en va. Complète la formule.", contentRefs: ["word-goodbye-go"], difficulty: 1, estimatedSeconds: 30, tags: ["salutations"], payload: { template: "안녕히 {{gap1}}", gaps: [{ id: "gap1", acceptedAnswers: ["가세요"] }], options: ["가세요", "계세요"], explanationFr: "La personne part : on lui dit 안녕히 가세요." } },
  { id: "ex-name-2", type: "fill-blank", prompt: "Complète la présentation : 저는 민수___", contentRefs: ["grammar-copula-polite"], difficulty: 1, estimatedSeconds: 30, tags: ["identité"], payload: { template: "저는 민수{{gap1}}", gaps: [{ id: "gap1", acceptedAnswers: ["예요"] }], options: ["이에요", "예요"], explanationFr: "민수 se termine par une voyelle : on emploie 예요." } },
  { id: "ex-name-3", type: "multiple-choice", prompt: "Comment dit-on « Je suis étudiant » ?", contentRefs: ["grammar-copula-polite"], difficulty: 1, estimatedSeconds: 20, tags: ["identité"], payload: { options: [{ id: "o1", text: "저는 학생이에요." }, { id: "o2", text: "저는 학생예요." }], correctOptionId: "o1", explanationFr: "학생 se termine par une consonne : 학생이에요." } },
  { id: "ex-name-4", type: "translation", prompt: "Que signifie 이름 ?", contentRefs: ["word-name"], difficulty: 1, estimatedSeconds: 30, tags: ["identité"], payload: { direction: "ko-fr", context: "Mot de la leçon", acceptedAnswers: ["nom", "prénom", "nom, prénom", "le nom", "le prénom"], normalization: ["trim", "ignore-final-punctuation"], explanationFr: "이름 veut dire nom ou prénom." } },
  { id: "ex-dialogue-2", type: "multiple-choice", prompt: "Quelle phrase sert à dire son nom ?", contentRefs: ["word-name"], difficulty: 1, estimatedSeconds: 20, tags: ["présentation"], payload: { options: [{ id: "o1", text: "제 이름은 민수예요." }, { id: "o2", text: "안녕히 계세요." }], correctOptionId: "o1", explanationFr: "제 이름은 민수예요 veut dire « Je m’appelle Minsu »." } },
  { id: "ex-dialogue-3", type: "fill-blank", prompt: "Complète la formule de rencontre.", contentRefs: ["word-glad"], difficulty: 1, estimatedSeconds: 30, tags: ["présentation"], payload: { template: "만나서 {{gap1}}", gaps: [{ id: "gap1", acceptedAnswers: ["반가워요"] }], options: ["반가워요", "가세요"], explanationFr: "만나서 반가워요 : ravi de faire votre connaissance." } },
  { id: "ex-unit1-check-1", type: "multiple-choice", prompt: "Quelle formule convient pour saluer poliment à l’arrivée ?", contentRefs: ["word-annyeonghaseyo"], difficulty: 1, estimatedSeconds: 20, tags: ["bilan-unité"], payload: { options: [{ id: "o1", text: "안녕하세요." }, { id: "o2", text: "안녕히 가세요." }], correctOptionId: "o1", explanationFr: "안녕하세요 est la salutation de rencontre." } },
  { id: "ex-unit1-check-2", type: "multiple-choice", prompt: "Ton interlocuteur quitte le lieu. Quelle formule de départ choisis-tu ?", contentRefs: ["example-goodbye-01"], difficulty: 1, estimatedSeconds: 20, tags: ["bilan-unité"], payload: { options: [{ id: "o1", text: "안녕히 가세요." }, { id: "o2", text: "안녕히 계세요." }], correctOptionId: "o1", explanationFr: "On dit 안녕히 가세요 à la personne qui part." } },
  { id: "ex-unit1-check-3", type: "multiple-choice", prompt: "학생 se termine par une consonne. Quelle forme de copule suit ?", contentRefs: ["grammar-copula-polite"], difficulty: 1, estimatedSeconds: 20, tags: ["bilan-unité"], payload: { options: [{ id: "o1", text: "이에요" }, { id: "o2", text: "예요" }], correctOptionId: "o1", explanationFr: "Après un nom terminé par une consonne, utilise 이에요." } },
  { id: "ex-unit1-check-4", type: "multiple-choice", prompt: "민수 se termine par une voyelle. Quelle forme de copule suit ?", contentRefs: ["grammar-copula-polite"], difficulty: 1, estimatedSeconds: 20, tags: ["bilan-unité"], payload: { options: [{ id: "o1", text: "이에요" }, { id: "o2", text: "예요" }], correctOptionId: "o2", explanationFr: "Après un nom terminé par une voyelle, utilise 예요." } },
  { id: "ex-unit1-check-5", type: "multiple-choice", prompt: "Que signifie 만나서 반가워요 dans une présentation ?", contentRefs: ["word-glad"], difficulty: 1, estimatedSeconds: 20, tags: ["bilan-unité"], payload: { options: [{ id: "o1", text: "Ravi de faire votre connaissance." }, { id: "o2", text: "Où habitez-vous ?" }], correctOptionId: "o1", explanationFr: "C’est une formule polie de rencontre." } },
];
export const validatedExercises: Exercise[] = exercises.map((exercise) => exerciseSchema.parse(exercise));

const result = validateCurriculum({
  levels: { filePath: "curriculum/level-1", data: [level1] }, units: { filePath: "curriculum/units-level-1", data: [unit1, unit2] },
  lessons: { filePath: "curriculum/lessons-level-1", data: lessons }, examples: { filePath: "curriculum/examples-level-1", data: examples },
  grammarRules: { filePath: "curriculum/grammar-level-1", data: grammarRules }, vocabulary: { filePath: "curriculum/vocabulary-level-1", data: vocabulary },
  exercises: { filePath: "curriculum/exercises-level-1", data: exercises },
});
if (!result.success) throw new Error(`Le programme TOPIK I est invalide : ${result.issues.map((issue) => `${issue.filePath}:${issue.fieldPath} ${issue.message}`).join("; ")}`);

export type CurriculumLessonId = (typeof lessons)[number]["id"];
