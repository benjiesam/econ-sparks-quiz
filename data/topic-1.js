// Topic 1: The basic economic problem
// Each question: id, topic, subtopic (syllabus ref), source ("original" or the paper it came from),
// text, options (exactly 4, A-D), answer (0 = A ... 3 = D), explanation, optional svg diagram.
window.ECON_QUESTIONS.push(
{
  "id": "t1-cie25w-01",
  "topic": 1,
  "subtopic": "1.1 The nature of the economic problem",
  "source": "Cambridge 0455 · Oct/Nov 2025",
  "text": "Consumers and producers face the same problem of satisfying wants. What is the most likely reason wants cannot be satisfied?",
  "options": [
    "consumers and producers cannot establish an equilibrium price",
    "consumers have excess choice when producers oversupply",
    "consumers have limited income and producers have finite resources",
    "consumers lack information to buy and producers lack motivation to supply"
  ],
  "answer": 2,
  "explanation": "Scarcity applies to both sides: consumers have limited incomes and producers have finite resources, so not every want can be met."
},
{
  "id": "t1-cie25w-02",
  "topic": 1,
  "subtopic": "1.3 Opportunity cost",
  "source": "Cambridge 0455 · Oct/Nov 2025",
  "text": "A worker decides to leave their job as a bus driver and take a job as a lorry driver. What will increase the opportunity cost of this decision?",
  "options": [
    "an increase in the holidays for lorry drivers",
    "an increase in the income tax paid by bus drivers",
    "an increase in the wages of bus drivers",
    "an increase in the wages of lorry drivers"
  ],
  "answer": 2,
  "explanation": "The opportunity cost is the next best alternative given up, which is the bus driving job. Anything that makes the bus job more attractive, such as higher bus driver wages, raises what is sacrificed."
},
{
  "id": "t1-cie25w-03",
  "topic": 1,
  "subtopic": "1.4 Production possibility curve diagrams",
  "source": "Cambridge 0455 · Oct/Nov 2025",
  "text": "The diagram shows a country's production possibility curve (PPC). What would cause a movement from point X to point Y?",
  "options": [
    "decrease in productivity",
    "decrease in unemployment",
    "increase in capital investment",
    "increase in economic growth"
  ],
  "answer": 0,
  "explanation": "Y lies inside the curve, so the economy produces less of both goods with the same resources. A fall in productivity reduces output from the resources available. Lower unemployment, more investment and growth would all move output outwards, not inwards.",
  "svg": "<div class=\"diagram-wrap\">\n<svg width=\"240\" height=\"210\" viewBox=\"0 0 240 210\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial,sans-serif\">\n  <defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M1 1L9 5L1 9\" fill=\"none\" stroke=\"#0f5c49\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></marker>\n  <marker id=\"dah\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M1 1L9 5L1 9\" fill=\"none\" stroke=\"#5a8a7a\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></marker></defs>\n  <line x1=\"38\" y1=\"178\" x2=\"38\" y2=\"8\" stroke=\"#0f5c49\" stroke-width=\"1.5\" marker-end=\"url(#ah)\"/>\n  <line x1=\"38\" y1=\"178\" x2=\"228\" y2=\"178\" stroke=\"#0f5c49\" stroke-width=\"1.5\" marker-end=\"url(#ah)\"/>\n  <text x=\"12\" y=\"95\" font-size=\"11\" fill=\"#0f5c49\" text-anchor=\"middle\" transform=\"rotate(-90,12,95)\">machines</text>\n  <text x=\"220\" y=\"196\" font-size=\"11\" fill=\"#0f5c49\" text-anchor=\"middle\">food</text>\n  <text x=\"30\" y=\"175\" font-size=\"10\" fill=\"#5a8a7a\" text-anchor=\"middle\">O</text>\n  <path d=\"M 38 18 C 55 35 90 65 130 108 C 158 138 188 162 218 178\" fill=\"none\" stroke=\"#2aab8a\" stroke-width=\"2.5\"/>\n  <text x=\"196\" y=\"162\" font-size=\"12\" fill=\"#2aab8a\" font-weight=\"bold\">PPC</text>\n  <circle cx=\"130\" cy=\"108\" r=\"5\" fill=\"#c0392b\"/>\n  <text x=\"140\" y=\"105\" font-size=\"13\" fill=\"#c0392b\" font-weight=\"bold\">X</text>\n  <circle cx=\"92\" cy=\"148\" r=\"5\" fill=\"#1a7d52\"/>\n  <text x=\"102\" y=\"146\" font-size=\"13\" fill=\"#1a7d52\" font-weight=\"bold\">Y</text>\n  <line x1=\"125\" y1=\"112\" x2=\"98\" y2=\"143\" stroke=\"#5a8a7a\" stroke-width=\"1.3\" stroke-dasharray=\"5,3\" marker-end=\"url(#dah)\"/>\n</svg></div>"
},
{
  "id": "t1-es-01",
  "topic": 1,
  "subtopic": "1.2 The factors of production",
  "source": "original",
  "text": "Which is an example of capital as a factor of production?",
  "options": [
    "money saved in a bank account",
    "a farmer's tractor",
    "a forest used for timber",
    "the skills of an engineer"
  ],
  "answer": 1,
  "explanation": "Capital means human-made goods used to make other goods, like a tractor. Money is not a factor of production, a forest is land and an engineer's skills are part of labour."
},
{
  "id": "t1-es-02",
  "topic": 1,
  "subtopic": "1.2 The factors of production",
  "source": "original",
  "text": "What is the reward to the factor of production enterprise?",
  "options": [
    "interest",
    "profit",
    "rent",
    "wages"
  ],
  "answer": 1,
  "explanation": "Entrepreneurs organise the other factors and take the risk, and their reward is profit. Capital earns interest, land earns rent and labour earns wages."
},
{
  "id": "t1-es-03",
  "topic": 1,
  "subtopic": "1.1 The nature of the economic problem",
  "source": "original",
  "text": "Why does a free good not have to be included when a country decides how to allocate its scarce resources?",
  "options": [
    "it is provided by the government",
    "it is produced by charities",
    "it is only consumed by people on low incomes",
    "it has no opportunity cost"
  ],
  "answer": 3,
  "explanation": "A free good, such as air, is not scarce, so using it means giving up nothing else. Goods the government provides are still economic goods because scarce resources are used to make them."
},
{
  "id": "t1-es-04",
  "topic": 1,
  "subtopic": "1.3 Opportunity cost",
  "source": "original",
  "text": "A government has enough funds for one project. It chooses a new airport. Its ranking of the other options was: 1 hospitals, 2 schools, 3 roads. What is the opportunity cost of the airport?",
  "options": [
    "the hospitals",
    "the hospitals and the schools",
    "the money spent on the airport",
    "the hospitals, the schools and the roads"
  ],
  "answer": 0,
  "explanation": "Opportunity cost is only the next best alternative given up. Here that is the hospitals, not every option that was rejected."
},
{
  "id": "t1-es-05",
  "topic": 1,
  "subtopic": "1.2 The factors of production",
  "source": "original",
  "text": "Which change would most likely increase the geographical mobility of labour?",
  "options": [
    "a large rise in house prices in areas with job vacancies",
    "a cut in government funding for retraining courses",
    "stronger family ties in local communities",
    "a national website listing job vacancies in every region"
  ],
  "answer": 3,
  "explanation": "Geographical mobility is how easily workers move between places. Better information about jobs elsewhere helps them move. Higher housing costs and family ties hold them back, and retraining is about occupational mobility."
},
{
  "id": "t1-es-06",
  "topic": 1,
  "subtopic": "1.2 The factors of production",
  "source": "original",
  "text": "Which policy is most likely to increase the occupational mobility of labour?",
  "options": [
    "free government retraining courses",
    "cheaper removal and relocation costs",
    "more on-the-job training in very specialised skills",
    "a rise in the cost of renting houses"
  ],
  "answer": 0,
  "explanation": "Occupational mobility is how easily workers change jobs. Retraining gives them new skills. Removal costs affect geographical mobility, and very specialised training makes it harder to switch jobs."
},
{
  "id": "t1-es-07",
  "topic": 1,
  "subtopic": "1.4 Production possibility curve diagrams",
  "source": "original",
  "text": "Why is a production possibility curve usually drawn bowed outwards (concave to the origin)?",
  "options": [
    "consumer wants are unlimited",
    "resources are not equally suited to producing both goods",
    "the economy is always at full employment",
    "the opportunity cost of each good stays the same"
  ],
  "answer": 1,
  "explanation": "As more of one good is made, resources less suited to it are switched over, so more and more of the other good has to be given up. Rising opportunity cost bows the curve out. A constant cost would give a straight line."
},
{
  "id": "t1-es-08",
  "topic": 1,
  "subtopic": "1.4 Production possibility curve diagrams",
  "source": "original",
  "text": "What would shift a country's production possibility curve outwards?",
  "options": [
    "a fall in unemployment",
    "a rise in the prices of consumer goods",
    "the discovery of new oil reserves",
    "the emigration of skilled workers"
  ],
  "answer": 2,
  "explanation": "Extra resources raise the maximum the economy can produce, so the curve shifts out. Lower unemployment moves the economy towards the curve but does not shift it. Emigration shifts it inwards."
},
{
  "id": "t1-es-09",
  "topic": 1,
  "subtopic": "1.4 Production possibility curve diagrams",
  "source": "original",
  "text": "A country can produce these combinations of food and clothing: (0 food, 50 clothing), (10, 45), (20, 35), (30, 20), (40, 0). What is the opportunity cost of increasing food output from 20 to 30 units?",
  "options": [
    "1.5 units of clothing",
    "5 units of clothing",
    "15 units of clothing",
    "20 units of clothing"
  ],
  "answer": 2,
  "explanation": "Clothing falls from 35 to 20 units, so 15 units of clothing are given up for the extra 10 units of food. 1.5 units is the cost per unit of food, not the total."
},
{
  "id": "t1-es-10",
  "topic": 1,
  "subtopic": "1.4 Production possibility curve diagrams",
  "source": "original",
  "text": "The diagram shows a country's PPC. Which statement is correct?",
  "options": [
    "at V, the country is not using all of its resources",
    "at W, more consumer goods can only be made by giving up capital goods",
    "a fall in unemployment would move the economy from V to Z",
    "Z cannot be reached with the country's current resources and technology"
  ],
  "answer": 3,
  "explanation": "Z lies outside the curve, so it cannot be produced with existing resources and technology. V is on the curve, so resources are fully used. Only growth that shifts the PPC outwards could make Z reachable.",
  "svg": "<div class=\"diagram-wrap\"><svg width=\"250\" height=\"210\" viewBox=\"0 0 250 210\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M1 1L9 5L1 9\" fill=\"none\" stroke=\"#0f5c49\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></marker></defs>\n<line x1=\"38\" y1=\"178\" x2=\"38\" y2=\"8\" stroke=\"#0f5c49\" stroke-width=\"1.5\" marker-end=\"url(#ah)\"/>\n<line x1=\"38\" y1=\"178\" x2=\"228\" y2=\"178\" stroke=\"#0f5c49\" stroke-width=\"1.5\" marker-end=\"url(#ah)\"/>\n<text x=\"30\" y=\"188\" font-size=\"10\" fill=\"#5a8a7a\" text-anchor=\"middle\">O</text><text x=\"14\" y=\"95\" font-size=\"11\" fill=\"#0f5c49\" text-anchor=\"middle\" transform=\"rotate(-90,14,95)\">capital goods</text><text x=\"232\" y=\"198\" font-size=\"11\" fill=\"#0f5c49\" text-anchor=\"end\">consumer goods</text>\n<path d=\"M 38 30 C 110 34 180 90 200 178\" fill=\"none\" stroke=\"#2aab8a\" stroke-width=\"2.5\"/>\n<text x=\"196\" y=\"150\" font-size=\"12\" fill=\"#2aab8a\" font-weight=\"bold\">PPC</text>\n<circle cx=\"95\" cy=\"120\" r=\"4.5\" fill=\"#1a7d52\"/><text x=\"104\" y=\"115\" font-size=\"13\" fill=\"#1a7d52\" font-weight=\"bold\">W</text><circle cx=\"175\" cy=\"52\" r=\"4.5\" fill=\"#c0392b\"/><text x=\"184\" y=\"47\" font-size=\"13\" fill=\"#c0392b\" font-weight=\"bold\">Z</text><circle cx=\"139\" cy=\"73\" r=\"4.5\" fill=\"#0f5c49\"/><text x=\"148\" y=\"68\" font-size=\"13\" fill=\"#0f5c49\" font-weight=\"bold\">V</text></svg></div>"
},
{
  "id": "t1-es-11",
  "topic": 1,
  "subtopic": "1.4 Production possibility curve diagrams",
  "source": "original",
  "text": "On the diagram, the economy moves from W to V. What is the most likely cause?",
  "options": [
    "a fall in unemployment",
    "an improvement in technology",
    "an increase in the labour force",
    "the discovery of new raw materials"
  ],
  "answer": 0,
  "explanation": "W is inside the curve and V is on it, so idle resources are being brought into use. Better technology, more workers and new raw materials would shift the curve itself.",
  "svg": "<div class=\"diagram-wrap\"><svg width=\"250\" height=\"210\" viewBox=\"0 0 250 210\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Arial,sans-serif\"><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"5\" markerHeight=\"5\" orient=\"auto\"><path d=\"M1 1L9 5L1 9\" fill=\"none\" stroke=\"#0f5c49\" stroke-width=\"1.5\" stroke-linecap=\"round\"/></marker></defs>\n<line x1=\"38\" y1=\"178\" x2=\"38\" y2=\"8\" stroke=\"#0f5c49\" stroke-width=\"1.5\" marker-end=\"url(#ah)\"/>\n<line x1=\"38\" y1=\"178\" x2=\"228\" y2=\"178\" stroke=\"#0f5c49\" stroke-width=\"1.5\" marker-end=\"url(#ah)\"/>\n<text x=\"30\" y=\"188\" font-size=\"10\" fill=\"#5a8a7a\" text-anchor=\"middle\">O</text><text x=\"14\" y=\"95\" font-size=\"11\" fill=\"#0f5c49\" text-anchor=\"middle\" transform=\"rotate(-90,14,95)\">capital goods</text><text x=\"232\" y=\"198\" font-size=\"11\" fill=\"#0f5c49\" text-anchor=\"end\">consumer goods</text>\n<path d=\"M 38 30 C 110 34 180 90 200 178\" fill=\"none\" stroke=\"#2aab8a\" stroke-width=\"2.5\"/>\n<text x=\"196\" y=\"150\" font-size=\"12\" fill=\"#2aab8a\" font-weight=\"bold\">PPC</text>\n<circle cx=\"95\" cy=\"120\" r=\"4.5\" fill=\"#1a7d52\"/><text x=\"104\" y=\"115\" font-size=\"13\" fill=\"#1a7d52\" font-weight=\"bold\">W</text><circle cx=\"175\" cy=\"52\" r=\"4.5\" fill=\"#c0392b\"/><text x=\"184\" y=\"47\" font-size=\"13\" fill=\"#c0392b\" font-weight=\"bold\">Z</text><circle cx=\"139\" cy=\"73\" r=\"4.5\" fill=\"#0f5c49\"/><text x=\"148\" y=\"68\" font-size=\"13\" fill=\"#0f5c49\" font-weight=\"bold\">V</text></svg></div>"
},
{
  "id": "t1-es-12",
  "topic": 1,
  "subtopic": "1.2 The factors of production",
  "source": "original",
  "text": "A government raises the age at which people can claim a state pension. What is the most likely effect on the factors of production?",
  "options": [
    "the quality of capital increases",
    "the quantity of labour increases",
    "the quantity of land decreases",
    "the supply of enterprise decreases"
  ],
  "answer": 1,
  "explanation": "If people work for more years before retiring, the working population and the quantity of labour available both increase."
}
);
