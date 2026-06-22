// Toplam 101 Soruluk Tam Liste
const allQuestions = [
    // 1. Parti
    {q: "She's a very good swimmer. She ______ swim very well.", options: ["must", "can't", "could", "has to", "can"], correct: "can"},
    {q: "We ______ wear uniforms at school. It's our school's rule.", options: ["could", "can't", "don't have to", "can", "must"], correct: "must"},
    {q: "______ you help me with this box?", options: ["Has to", "Can", "Must", "Have to", "Mustn't"], correct: "Can"},
    {q: "My grandfather ______ play the piano when he was young.", options: ["must", "have to", "can", "could", "has to"], correct: "could"},
    {q: "You ______ park your car here. It's forbidden.", options: ["don't have to", "can't", "can", "could", "must"], correct: "can't"},
    {q: "I ______ finish my homework before dinner.", options: ["don't have to", "have to", "could", "mustn't", "can"], correct: "have to"},
    {q: "______ use your pen for a minute, please?", options: ["Must I", "Can I", "Can you", "Do I have to", "Do you have to"], correct: "Can I"},
    {q: "He ______ come to the party yesterday because he was sick.", options: ["mustn't", "has to", "couldn't", "can", "can't"], correct: "couldn't"},
    {q: "Students ______ be quiet during the exam.", options: ["could", "can't", "must", "don't have to", "can"], correct: "must"},
    {q: "We ______ clean the house today because guests are coming.", options: ["mustn't", "don't have to", "have to", "could", "can"], correct: "have to"},
    // 2. Parti
    {q: "I am very full. I ______ eat another bite of this cake.", options: ["could", "can't", "must", "have to", "can"], correct: "can't"},
    {q: "The museum is free today, so we ______ pay anything to get in.", options: ["couldn't", "don't have to", "mustn't", "must", "can"], correct: "don't have to"},
    {q: "When my grandfather was young, he ______ run very fast and win races.", options: ["could", "mustn't", "can't", "must", "has to"], correct: "could"},
    {q: "This is a secret! You ______ tell anyone about our plan.", options: ["have to", "mustn't", "don't have to", "can", "could"], correct: "mustn't"},
    {q: "______ you swim when you were only five years old?", options: ["Can't", "Could", "Do you have to", "Must", "Have to"], correct: "Could"},
    {q: "Tomorrow is Sunday, so Myra ______ wake up early for school.", options: ["has to", "couldn't", "must", "doesn't have to", "can't"], correct: "doesn't have to"},
    {q: "Excuse me, ______ I borrow your pen for a minute, please?", options: ["mustn't", "don't have to", "can", "have to", "must"], correct: "can"},
    {q: "To get a driving license, you ______ pass a test first.", options: ["could", "mustn't", "don't have to", "can't", "have to"], correct: "have to"},
    {q: "Hurry up! We ______ leave now. We're going to miss the flight.", options: ["can't", "must", "don't have to", "has to", "couldn't"], correct: "must"},
    {q: "I am sorry, but I ______ help you with your homework right now because I am busy.", options: ["could", "don't have to", "must", "have to", "can't"], correct: "can't"},
    // 3. Parti
    {q: "She ______ to school every day.", options: ["goes", "going", "has gone", "is going", "went"], correct: "goes"},
    {q: "My mother ______ very busy today.", options: ["am", "are", "is", "be", "was"], correct: "is"},
    {q: "We ______ to school every weekday.", options: ["have gone", "are going", "went", "go", "goes"], correct: "go"},
    {q: "Jack ______ his grandparents at the moment.", options: ["visited", "visit", "is visiting", "has visited", "visits"], correct: "is visiting"},
    {q: "They ______ a new car next month.", options: ["buy", "have bought", "buys", "are going to buy", "bought"], correct: "are going to buy"},
    {q: "I ______ my best friend two days ago.", options: ["saw", "see", "seen", "am seeing", "have seen"], correct: "saw"},
    {q: "She already ______ her homework.", options: ["has finished", "hasn't finished", "did finish", "didn't finish", "is finishing"], correct: "has finished"},
    {q: "______ your parents at home yesterday evening?", options: ["Have", "Did", "Were", "Are", "Was"], correct: "Were"},
    {q: "My brother usually ______ computer games after school.", options: ["play", "has played", "is playing", "plays", "played"], correct: "plays"},
    {q: "We ______ lunch yet, so we are hungry.", options: ["have had", "aren't having", "had", "haven't had", "didn't have"], correct: "haven't had"},
    // 4. Parti
    {q: "Listen! The baby ______ now.", options: ["cried", "is crying", "cry", "has cried", "cries"], correct: "is crying"},
    {q: "She ______ a very busy student this semester, so she rarely hangs out with her friends.", options: ["was", "is", "been", "are", "am"], correct: "is"},
    {q: "We ______ to Germany last summer for our annual family vacation.", options: ["going", "have gone", "went", "go", "are going"], correct: "went"},
    {q: "Look at those dark clouds in the sky! It ______ very soon.", options: ["has rained", "rains", "rained", "is raining", "is going to rain"], correct: "is going to rain"},
    {q: "I ______ my keys yesterday morning, and I am still looking for them.", options: ["am losing", "lost", "have lost", "loses", "lose"], correct: "lost"},
    {q: "Mark ______ breakfast at home because he usually wakes up late.", options: ["isn't eating", "didn't ate", "don't eat", "hasn't eaten", "doesn't eat"], correct: "doesn't eat"},
    {q: "______ you ever visited an art museum in another country?", options: ["Are", "Did", "Do", "Have", "Were"], correct: "Have"},
    {q: "Listen! The teacher ______ the new grammar topic right now.", options: ["going to explain", "explains", "explained", "has explained", "is explaining"], correct: "is explaining"},
    {q: "They ______ at the school library two hours ago, but they are at the cafe now.", options: ["are", "did", "was", "have been", "were"], correct: "were"},
    {q: "My parents ______ to a new house next month; they have already packed everything.", options: ["are going to move", "moved", "moves", "move", "have moved"], correct: "are going to move"},
    // Eksik Olan 5. Parti
    {q: "Where ______ your cousin ______ nowadays? Is he still in London?", options: ["did / live", "do / live", "does / living", "has / lived", "is / living"], correct: "is / living"},
    {q: "I ______ tired yesterday, so I ______ to bed early.", options: ["was / go", "were / went", "am / go", "have been / gone", "was / went"], correct: "was / went"},
    {q: "______ they ever ______ to Italy?", options: ["Do / go", "Has / been", "Did / go", "Have / been", "Are / going"], correct: "Have / been"},
    {q: "Sarah ______ TV now because she ______ her project yet.", options: ["didn't watch / finished", "hasn't watched / isn't finishing", "isn't watching / has finished", "isn't watching / hasn't finished", "doesn't watch / didn't finish"], correct: "isn't watching / hasn't finished"},
    {q: "My brother ______ to school yesterday because he ______ sick.", options: ["doesn't go / is", "didn't go / was", "has gone / is", "went / was", "hasn't gone / was"], correct: "didn't go / was"},
    {q: "______ your daughter ______ English every day?", options: ["Has / studied", "Does / study", "Is / studying", "Did / study", "Do / study"], correct: "Does / study"},
    {q: "Tom ______ his keys, so he ______ the door now.", options: ["is losing / isn't opening", "has lost / couldn't open", "lost / didn't open", "loses / doesn't open", "has lost / can't open"], correct: "has lost / can't open"},
    {q: "They ______ to the beach tomorrow because the weather ______ sunny.", options: ["go / was", "are going to go / is", "are going / were", "have gone / are", "went / has been"], correct: "are going to go / is"},
    {q: "My sister ______ never ______ sushi before.", options: ["does / eat", "has / eaten", "is / eating", "have / eaten", "did / eat"], correct: "has / eaten"},
    {q: "We ______ on holiday last week, but today we ______ at work.", options: ["have been / was", "were / are", "was / are", "were / have been", "are / were"], correct: "were / are"},
    // Eksik Olan 6. Parti
    {q: "______ you ______ with your friends at the moment?", options: ["Do / chat", "Are / chatting", "Have / chatted", "Does / chat", "Did / chat"], correct: "Are / chatting"},
    {q: "I ______ tennis every weekend, but today I ______ basketball.", options: ["played / am playing", "play / am playing", "have played / play", "am playing / play", "play / played"], correct: "play / am playing"},
    {q: "Tom ______ his keys yesterday, so he ______ the door.", options: ["loses / doesn't open", "lost / couldn't open", "lost / hasn't opened", "has lost / can't open", "has lost / couldn't open"], correct: "lost / couldn't open"},
    {q: "______ your sister ______ dinner now?", options: ["Did / cook", "Does / cook", "Is / going to cook", "Has / cooked", "Is / cooking"], correct: "Is / cooking"},
    {q: "We ______ to Antalya next summer because we ______ a holiday plan already.", options: ["are going to go / have made", "went / made", "are going / make", "go / make", "have gone / made"], correct: "are going to go / have made"},
    {q: "My brother ______ never ______ sushi before.", options: ["is / eating", "does / eat", "have / eaten", "has / eaten", "did / ate"], correct: "has / eaten"},
    {q: "Tina and Sue ______ at home yesterday because they ______ sick.", options: ["was / are", "are / were", "were / were", "are / are", "have been / were"], correct: "were / were"},
    {q: "I ______ my friend twice this week, but I ______ him yesterday.", options: ["saw / haven't seen", "have seen / didn't see", "am seeing / didn't see", "see / didn't see", "have seen / haven't seen"], correct: "have seen / didn't see"},
    {q: "Norma: ______ your daughter ever ______ to summer camp? Jean: Yes, twice.", options: ["Are / going", "Did / go", "Has / been", "Do / go", "Have / been"], correct: "Has / been"},
    {q: "She ______ coffee every morning, but today she ______ tea.", options: ["drank / drinks", "is drinking / drinks", "has drunk / drinks", "drinks / drank", "drinks / is drinking"], correct: "drinks / is drinking"},
    // Eksik Olan 7. Parti
    {q: "We ______ our project yet, but we ______ it tomorrow.", options: ["haven't finished / finished", "didn't finish / finish", "don't finish / finished", "haven't finished / are going to finish", "aren't finishing / finish"], correct: "haven't finished / are going to finish"},
    {q: "Sarah is a ______ student. She learns new things quickly.", options: ["quiet", "serious", "clever", "lazy", "shy"], correct: "clever"},
    {q: "My sister is very ______. She always helps other people.", options: ["shy", "bald", "angry", "kind", "lazy"], correct: "kind"},
    {q: "Tom drives very ______. He never has accidents.", options: ["carefully", "careful", "care", "caring", "careless"], correct: "carefully"},
    {q: "The weather was very ______ yesterday, so we stayed at home.", options: ["rain", "raining", "rainy", "rains", "rained"], correct: "rainy"},
    {q: "I can't hear you. Please speak more ______.", options: ["clarity", "cleared", "clear", "clearing", "clearly"], correct: "clearly"},
    {q: "Jack is ______ today because he didn't sleep well last night.", options: ["thirsty", "hungry", "surprised", "happy", "tired"], correct: "tired"},
    {q: "We played very ______ in the final match and lost 5-0.", options: ["carefully", "well", "badly", "good", "easy"], correct: "badly"},
    {q: "My brother has short dark hair, but my sister has ______ blonde hair.", options: ["long", "tall", "slim", "curly", "friendly"], correct: "long"},
    {q: "Choose the correct sentence.", options: ["She is sings beautifully.", "She beautifully is.", "She sings beautifully.", "She beautiful sings.", "She sings beautiful."], correct: "She sings beautifully."},
    // Eksik Olan 8. Parti
    {q: "Emma is a very ______ student. She always studies ______ for her exams.", options: ["well / hard", "clever / hardly", "hard / hardly", "carefully / careful", "clever / hard"], correct: "clever / hard"},
    {q: "The children were very ______ after the trip, so they slept ______.", options: ["tiring / soundly", "tired / sound", "tiring / well", "tiredly / good", "tired / well"], correct: "tired / well"},
    {q: "Jack is a ______ driver, but he sometimes drives too ______.", options: ["care / fast", "careful / quickly", "carefully / fast", "careful / fast", "carefully / quickly"], correct: "careful / fast"},
    {q: "My grandmother is very ______. She always speaks ______ to everyone.", options: ["kind / kindly", "kindly / kindly", "kind / kind", "kindly / kind", "kindness / kindly"], correct: "kind / kindly"},
    {q: "The test was very ______, but Maria finished it ______.", options: ["difficulty / easy", "difficulty / easily", "difficultly / easy", "difficult / easily", "difficult / easy"], correct: "difficult / easily"},
    {q: "Ben is usually ______ in class, but today he answered all the questions ______.", options: ["quietly / confident", "quietly / confidently", "quiet / confidently", "quiet / confident", "confidence / confidently"], correct: "quiet / confidently"},
    {q: "The football team played ______ and the coach was very ______ with them.", options: ["badly / disappointed", "bad / disappointed", "bad / disappointing", "badly / disappointment", "badly / disappointing"], correct: "badly / disappointed"},
    {q: "My sister has ______ hair and she sings very ______.", options: ["longly / beautiful", "long / beautiful", "long / beautifully", "beautifully / beautifully", "beautifully / beautiful"], correct: "long / beautifully"},
    {q: "The waiter was very ______ and served the customers ______.", options: ["politely / politely", "polite / politely", "polite / polite", "politely / polite", "politeness / politely"], correct: "polite / politely"},
    {q: "Although the weather was ______, the children played ______ outside.", options: ["coldly / happily", "colder / happiness", "cold / happy", "cold / happily", "coldly / happy"], correct: "cold / happily"},
    // Eksik Olan 9. Parti
    {q: "This book is ______ than the one we read last week.", options: ["interestinger", "the most interesting", "most interesting", "more interesting", "as interesting"], correct: "more interesting"},
    {q: "Mount Everest is ______ mountain in the world.", options: ["the most high", "highest", "the highest", "more higher", "higher"], correct: "the highest"},
    {q: "My new phone is ______ than my old one.", options: ["gooder", "more good", "the best", "best", "better"], correct: "better"},
    {q: "Yesterday was ______ day of the year so far.", options: ["hottest", "the most hot", "the hottest", "hotter", "more hot"], correct: "the hottest"},
    {q: "Driving a car is ______ than riding a bicycle.", options: ["more faster", "faster", "more fast", "the fastest", "fastest"], correct: "faster"},
    {q: "An elephant is ______ than a lion, but the blue whale is ______ animal.", options: ["more heavy / the most heavy", "the heaviest / heavier", "heavier / heaviest", "heavier / the heaviest", "heavyer / most heaviest"], correct: "heavier / the heaviest"},
    {q: "This armchair is ______ than the old sofa, but it is not ______ seat in the room.", options: ["more comfortable / the most comfortable", "comfortabler / the comfortablest", "more comfortable / most comfortable", "most comfortable / more comfortable", "the most comfortable / comfortabler"], correct: "more comfortable / the most comfortable"},
    {q: "My brother's exam results were ______ than mine, but Susan got ______ grade in class.", options: ["the worst / worse", "more bad / the most bad", "worse / worst", "worse / the worst", "badder / the baddest"], correct: "worse / the worst"},
    {q: "A city is usually ______ than a village, but Tokyo is ______ city I know.", options: ["more crowded / the most crowded", "the most crowded / more crowded", "crowdedest / more crowded", "more crowded / most crowded", "crowdeder / the crowdedest"], correct: "more crowded / the most crowded"},
    {q: "Maths is ______ than History for me, but Science is ______ subject of all.", options: ["easier / the easiest", "the easiest / easier", "easyer / the easiest", "more easy / the most easy", "easier / easiest"], correct: "easier / the easiest"},
    // Eksik Olan Son Ekranlar
    {q: "Summer is usually ______ than spring.", options: ["the hottest", "more hot", "as hot", "hotter", "hottest"], correct: "hotter"},
    {q: "This is ______ movie I have ever watched.", options: ["the excitingest", "more exciting", "the most exciting", "excitinger", "most exciting"], correct: "the most exciting"},
    {q: "My grandfather is ______ person in our family.", options: ["oldest", "older", "the most old", "the oldest", "more older"], correct: "the oldest"},
    {q: "A Ferrari is ______ than a Fiat.", options: ["expensiver", "most expensive", "the most expensive", "as expensive", "more expensive"], correct: "more expensive"},
    {q: "The supermarket is ______ than the local shop.", options: ["more big", "more bigger", "biggest", "the biggest", "bigger"], correct: "bigger"},
    {q: "A plane is ______ than a train, but it is also ______ option.", options: ["fastest / most expensive", "the fastest / more expensive", "more fast / the expensivest", "faster / the most expensive", "faster / more expensive"], correct: "faster / the most expensive"},
    {q: "This test is ______ than the last one, but it is not ______ exam of the semester.", options: ["easier / hardest", "more easy / the most hard", "easier / the hardest", "easyer / the most hardest", "the easiest / harder"], correct: "easier / the hardest"},
    {q: "My coffee is ______ than yours, but Linda's coffee is ______ of all.", options: ["gooder / the baddest", "worse / worst", "better / the best", "the best / better", "more good / the most good"], correct: "better / the best"},
    {q: "A turtle is ______ than a rabbit, but it is not ______ animal in the world.", options: ["slower / slowest", "the slowest / slower", "slower / the slowest", "slowest / the slower", "more slow / the most slow"], correct: "slower / the slowest"},
    {q: "Gold is ______ than silver, but diamond is ______ material.", options: ["more precious / most precious", "the most precious / preciouser", "more precious / the most precious", "preciouser / the preciousest", "most precious / more precious"], correct: "more precious / the most precious"}
];

// Soruları 10'arlı gruplara böl
const tests = [];
for (let i = 0; i < allQuestions.length; i += 10) {
    tests.push(allQuestions.slice(i, i + 10));
}

// Global Değişkenler
let currentTest = [];
let wrongQuestions = [];
let currentIndex = 0;
let score = 0;

// DOM Elementleri
const homeScreen = document.getElementById('home-screen');
const quizScreen = document.getElementById('quiz-screen');
const resultScreen = document.getElementById('result-screen');
const testList = document.getElementById('test-list');
const questionTracker = document.getElementById('question-tracker');
const scoreTracker = document.getElementById('score-tracker');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const nextBtn = document.getElementById('next-btn');
const scoreText = document.getElementById('score-text');
const retryWrongBtn = document.getElementById('retry-wrong-btn');
const homeBtn = document.getElementById('home-btn');

// Ana ekranı yükle
function init() {
    testList.innerHTML = '';
    tests.forEach((test, index) => {
        const btn = document.createElement('button');
        btn.className = 'btn';
        btn.innerText = `Test ${index + 1} (${test.length} Soru)`;
        btn.onclick = () => startTest(test);
        testList.appendChild(btn);
    });
}

// Ekranlar arası geçiş
function switchScreen(screen) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    screen.classList.add('active');
}

// Testi başlat
function startTest(testQuestions) {
    currentTest = [...testQuestions];
    wrongQuestions = [];
    currentIndex = 0;
    score = 0;
    switchScreen(quizScreen);
    loadQuestion();
}

// Soruyu ekrana yazdır
function loadQuestion() {
    nextBtn.classList.add('hidden');
    optionsContainer.innerHTML = '';
    
    const q = currentTest[currentIndex];
    questionTracker.innerText = `Soru: ${currentIndex + 1} / ${currentTest.length}`;
    scoreTracker.innerText = `Doğru: ${score}`;
    questionText.innerText = q.q;

    // Şıkları her seferinde karıştır
    const shuffledOptions = [...q.options].sort(() => Math.random() - 0.5);

    shuffledOptions.forEach(opt => {
        const div = document.createElement('div');
        div.className = 'option';
        div.innerText = opt;
        div.onclick = () => checkAnswer(div, opt, q);
        optionsContainer.appendChild(div);
    });
}

// Cevabı kontrol et
function checkAnswer(selectedDiv, selectedOpt, qObj) {
    // Tıklamaları kapat
    const allOpts = optionsContainer.querySelectorAll('.option');
    allOpts.forEach(opt => opt.classList.add('disabled'));

    if (selectedOpt === qObj.correct) {
        // Doğru cevap
        selectedDiv.classList.add('correct');
        score++;
        scoreTracker.innerText = `Doğru: ${score}`;
    } else {
        // Yanlış cevap
        selectedDiv.classList.add('wrong');
        
        // Yanlışlar listesine ekle (zaten yoksa)
        if (!wrongQuestions.includes(qObj)) {
            wrongQuestions.push(qObj);
        }
        
        // Doğru cevabı bulup yeşil yap
        allOpts.forEach(opt => {
            if (opt.innerText === qObj.correct) {
                opt.classList.add('correct');
            }
        });
    }

    nextBtn.classList.remove('hidden');
}

// Sonraki soru butonu
nextBtn.onclick = () => {
    currentIndex++;
    if (currentIndex < currentTest.length) {
        loadQuestion();
    } else {
        showResults();
    }
};

// Sonuç ekranı
function showResults() {
    switchScreen(resultScreen);
    scoreText.innerText = `Puanınız: ${score} / ${currentTest.length}`;
    
    if (wrongQuestions.length > 0) {
        retryWrongBtn.classList.remove('hidden');
        retryWrongBtn.innerText = `Yanlışları Tekrar Çöz (${wrongQuestions.length} Soru)`;
    } else {
        retryWrongBtn.classList.add('hidden');
    }
}

// Yanlışları tekrar çöz
retryWrongBtn.onclick = () => {
    currentTest = [...wrongQuestions];
    wrongQuestions = [];
    currentIndex = 0;
    score = 0;
    switchScreen(quizScreen);
    loadQuestion();
};

// Ana menüye dön
homeBtn.onclick = () => {
    switchScreen(homeScreen);
};

// Uygulamayı başlat
init();