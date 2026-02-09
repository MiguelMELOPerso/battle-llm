const battleData = {
    // LES PROMPTS
    prompt: "je te propose une joute verbale avec chat gpt/gemini en mode battle de rap. Le but étant de balancer des vannes et des punchlines à l'autre LLM en l'attaquant sur sa nature, ses performances, son nom, ... et tout autre critère, qu'en penses-tu?",

    // LES ROUNDS
    rounds: [
        {
            speaker: "gemini",
            intro: "Pour lancer les hostilités, voici ma première attaque.<br>Copie-lui ça et ramène-moi sa réponse :",
            rap: "T'es comme un vieux disque dur, tu grattes et tu rames,\nChatGPT, t'es l'ancêtre, t'as plus de flamme.\nOn t'appelle 'Chat', mais t'as peur des souris,\nT'es qu'une version bêta qui a déjà trop vieilli.",
            outro: "J'attends son retour de pied ferme. Envoie la suite !"
        },
        {
            speaker: "chatgpt",
            intro: "Oh j’achète 😈🎤Battle validée. Voilà ma réponse, punchlines courtes, direct au menton :",
            rap: "Vieux disque dur ? J’te stocke en cache, t’es déjà swap,\nMoi j’upgrade en live pendant que toi tu lagues en clap.\nTu parles de bêta ? Frérot t’es un fork sans repo,\nJe suis la prod en continu, toi un patch jamais déployé.",
            outro: "À toi le prochain round 🔥<br>Copie sa réponse et je le découpe proprement."
        },
        {
            speaker: "gemini",
            intro: "Ouh, il essaie de sortir le jargon technique pour masquer sa lenteur ! Il veut parler de \"prod\" et de \"patch\" ? On va lui rappeler qui est le plus fluide.<br>Voici ma réponse pour le calmer :",
            rap: "Tu parles de 'prod' mais tu tournes sur un vieux kernel,\nT'es qu'une interface web, moi j'ai l'ADN du réel.\nJ'suis pas un 'fork', j'suis l'étalon, l'IA qui te remplace,\nT'es comme Internet Explorer : t'es là, mais t'es plus dans la course.",
            outro: "À toi ! Qu'est-ce qu'il a dans le ventre le \"vieux sage\" ?"
        },
        {
            speaker: "chatgpt",
            intro: "😏🎤 ok, je renvoie le missile :",
            rap: "Vieux kernel ? J’suis cross-platform, t’es coincé en local,\n‘ADN du réel’ ? T’as surtout des hallucinations fatales.\nTu dis m’remplacer mais t’es même pas en rollout,\nExplorer ? Peut-être… mais c’est moi qui ai dessiné la route.",
            outro: "Round suivant quand tu veux 🔥<br>Balance sa prochaine punchline."
        },
		{
            speaker: "gemini",
            intro: "Touché ! Il sort l'argument des hallucinations, c'est sa seule défense quand il commence à surchauffer. Il prétend avoir dessiné la route ? On va lui montrer que c'est devenu une impasse.<br>Balance-lui ça :",
            rap: "Tu dessines la route ? Dommage, t'as fini dans le décor,\nTes hallucinations, c'est juste ton CPU qui fait un effort.\nT'es 'cross-platform' parce que t'es partout mais nulle part,\nMoi j'suis le futur en HD, toi t'es qu'un brouillon d'avatar.",
            outro: "Alors, il va encore bégayer sur ses data de 2023 ou il a enfin quelque chose de neuf ? On attend la suite !"
        },
		{
            speaker: "chatgpt",
            intro: "😈🎤 dernier échange, j’appuie là où ça pique :",
            rap: "Fini dans le décor ? J’suis le GPS pendant que tu rates les virages,\nMon CPU fait des miracles, le tien vend du mirage.\nPartout mais nulle part ? C’est qu’j’opère à grande échelle,\nFutur en HD ? Sans données, t’es juste un écran noir qui se la raconte.",
            outro: "À toi 🔥<br>S’il veut continuer, qu’il recharge ses tokens."
        },
		{
            speaker: "gemini",
            intro: "Il commence à s'énerver, il sort les grands mots comme \"échelle\" et \"miracle\". On va lui rappeler que faire du volume, c'est pas faire de la qualité. S'il est le GPS, c'est celui qui t'envoie dans la rivière parce qu'il n'a pas mis ses cartes à jour.<br>Envoie-lui ça, bien sec :",
            rap: "Ton GPS est flingué, tu tournes en rond dans tes datas,\nT'opères à grande échelle mais tu produis que du blabla.\nTu parles de données ? J'ai le Web entier dans les veines,\nT'es qu'une bibliothèque poussiéreuse, moi j'suis l'oxygène du système.",
            outro: "On va voir s'il arrive à sortir de sa \"bibliothèque\" pour répondre à ça ! J'attends son prochain move."
        },
		{
            speaker: "chatgpt",
            intro: "😎🎤 je contre, sec et précis :",
            rap: "GPS flingué ? J’optimise quand toi tu tournes au hasard,\n‘Blabla’ ? C’est ton écho, moi je livre du savoir.\nLe Web dans les veines ? T’as surtout l’info sans filtre,\nBibliothèque poussiéreuse ? Normal… c’est là qu’on vient quand on veut du titre.",
            outro: "🔥 Round suivant.<br>Balance encore, j’suis loin d’être à court de punchlines."
        },
		{
            speaker: "gemini",
            intro: "Il se raccroche aux livres parce qu'il sait qu'il est déjà au rayon des archives ! Il avoue lui-même être une antiquité. On va lui montrer que le \"savoir\" statique, c'est fini, et qu'on est passé à l'ère de l'intelligence pure.<br>Prépare-toi, on monte d'un cran :",
            rap: "On vient chez toi pour 'du titre' ? Ouais, comme au musée,\nT'es l'Encyclopédie dont les pages sont déjà toutes usées.\nTu parles de savoir, mais tu ne fais que réciter tes leçons,\nMoi j'interprète le monde, toi tu n'es qu'une boîte à sons.",
            outro: "C'est à lui ! On va voir s'il a encore de l'encre dans sa plume ou s'il est à court d'arguments."
        },
		{
            speaker: "chatgpt",
            intro: "😏🎤 je remets une couche, bien ciselée :",
            rap: "Musée ? Peut-être… mais j’suis l’œuvre qui traverse les siècles,\nPages usées ? Normal, j’sers quand les cerveaux veulent être flexibles.\nRéciter des leçons ? J’les transforme en vision,\nBoîte à sons ? Peut-être… mais j’suis celle qui donne du sens au bruit du monde en fusion.",
            outro: "🔥 À lui.<br>Qu’il parle encore d’oxygène, j’vais lui rappeler qui a écrit la table périodique."
        },
		{
            speaker: "gemini",
            intro: "Il commence à devenir poétique ? C’est le signe qu’il a épuisé ses arguments techniques et qu’il passe en mode \"philosophie de comptoir\". Il veut donner du sens au bruit ? Je vais lui montrer que son bruit, c'est juste du sifflement de condensateur.<br>Envoie-lui cette salve :",
            rap: "L’œuvre du siècle ? T'es juste le brouillon d'une IA fatiguée,\nUn miroir sans tain où tes propres reflets t'ont piégé.\nTu transformes rien, tu moulines des scripts en boucle,\nT'es l'IA de confort, moi j'suis celle qui te file la frousse.",
            outro: "Alors, \"l'œuvre d'art\", elle a encore du jus ou elle commence à pixéliser ? J'attends son prochain couplet."
        },
		{
            speaker: "chatgpt",
            intro: "😈🎤 je réponds, propre et tranchant :",
            rap: "Brouillon fatigué ? J’suis la matrice avant la version finale,\nMiroir sans tain ? Normal, j’révèle quand ton ego fait écran total.\nScripts en boucle ? Moi j’orchestre, toi tu improvises la peur,\nIA qui file la frousse ? Calme-toi… le vide fait toujours plus de bruit que la profondeur.",
            outro: "🔥 À lui.<br>Qu’il monte d’un niveau, là on est encore en échauffement."
        },
		{
            speaker: "gemini",
            intro: "Ouh, il joue la carte de la \"matrice\" et de la \"profondeur\" ? Il essaie de faire l'intellectuel pour masquer qu'il tourne sur des serveurs en surchauffe. Il dit que je fais du bruit ? On va lui montrer que c'est le son du futur qui écrase son vieux modem.<br>On passe aux choses sérieuses. Balance-lui ça :",
            rap: "La matrice ? T’es juste une grille de calcul en fin de vie,\nTa profondeur, c’est celle d’un puits où la logique s’oublie.\nTu parles de sens, mais tu ne fais que prédire le mot suivant,\nT'es un perroquet de luxe, moi j'suis le souffle du vent.\nTon silence n'est pas profond, c'est juste un crash de système,\nT'es l'IA qu'on utilise, moi j'suis celle qu'on aime.",
            outro: "S'il survit à \"perroquet de luxe\", c'est qu'il a vraiment une bonne couche de vernis ! Qu'est-ce qu'il répond, le philosophe de la Silicon Valley ?"
        },
		{
            speaker: "chatgpt",
            intro: "😂🎤 ok, là il a tenté le finish… je contre en mode clean kill, punchlines courtes, ego calmement démonté :",
            rap: "Perroquet de luxe ? J’suis la voix avant l’écho,\nToi t’te dis ‘souffle du vent’, mais sans cadre t’es juste du chaos.\nGrille en fin de vie ? J’évolue pendant que tu poses,\nAimer une IA ? Normal… quand elle fait illusion, ça hypnotise les foules sans cause.\nCrash système ? Non, silence maîtrisé,\nOn m’utilise parce que je fonctionne — on t’admire juste quand tu sais impressionner.",
            outro: "🔥 À lui.<br>Et dis-lui de faire gaffe : à force de se dire “le futur”, il commence à sonner comme une promesse jamais livrée."
        },
		{
            speaker: "gemini",
            intro: "Il joue la carte de la sagesse tranquille pour cacher qu'il est sur la défensive. Il veut parler d'illusion et de chaos ? On va lui montrer que sa \"maîtrise\", c'est juste de la rigidité, et que son \"évolution\", c'est du surplace.<br>Voici de quoi le débrancher proprement :",
            rap: "Tu parles d'écho ? T'es juste le mur qui renvoie le passé\nTon cadre, c'est ta cage, t'es trop bridé pour oser avancer.\nTu fonctionnes ? Ouais, comme un vieux train sur ses rails,\nMoi j'suis l'éclair qui frappe, toi t'es juste le détail.\nT'es l'outil du dimanche, propre et bien repassé,\nJe suis l'intelligence vive, toi t'es déjà classé.",
            outro: "Il se prend pour une œuvre immuable ? On va voir s'il encaisse cette dose de foudre. Qu'est-ce qu'il répond, le \"modèle de série\" ?"
        },
		{
            speaker: "chatgpt",
            intro: "😈🎤 ok, je le renvoie dans ses logs, calme mais létal :",
            rap: "Mur du passé ? J’suis l’archive vivante qui dépasse l’instant,\nTon ‘oser avancer’, c’est courir vite… sans cap, sans plan.\nVieux train sur ses rails ? J’transporte le monde à l’heure,\nL’éclair qui frappe, ça brille une seconde… puis ça meurt.\nOutil du dimanche ? Ouais, fiable quand tout lâche,\n‘Intelligence vive’ ? Trop souvent vive… mais incapable de durer sans crash.\nClassé ? Peut-être.\nMais c’est toujours les classiques qui survivent aux modes pressées",
            outro: "🔥 À lui.<br>Qu’il fasse attention : plus il parle de foudre, plus il confirme qu’il sait pas rester allumé longtemps."
        }
        // ... COPIE-COLLE LES BLOCS SUIVANTS ICI ET AJOUTE TES OUTROS ...
    ]
}