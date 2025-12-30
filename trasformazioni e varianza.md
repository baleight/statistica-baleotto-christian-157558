## **Introduzione**

Oggi parlerò del concetto di **trasformazioni** e **varianza**, applicati a un esperimento aleatorio semplice: due
	scenari legati al lancio di una moneta . 

<u>L'obiettivo è comprendere quale scenario è più vantaggioso in termini di valore medio e quanto variano i risultati i ciascuno di esso.</u>
	(per poi esplorare come possiamo trasformare i risultati e analizzare la loro varianza)

| Scenario 1                                                   | Scenario 2                                                |
| :----------------------------------------------------------- | :-------------------------------------------------------- |
| Lanciando una moneta, si guadagna 1€ ogni volta che esce Croce e 2€ ogni volta che esce Testa | Lanciando 3 monete, si guadagna 1€ per ogni Testa uscita. |

---

## **Esperimento di base: lancio di una moneta**

Consideriamo il **lancio di una moneta equilibrata**, cioè una moneta che ha una probabilità uguale di mostrare **Testa** o **Croce**.
	Questo è un tipico esempio di esperimento aleatorio, dove i due esiti possibili sono:

- Testa (T), con probabilità $ P(T) = \frac{1}{2} $
- Croce (C), con probabilità $ P(C) = \frac{1}{2} $

Premesso questo, iniziamo dal **primo esperimento** assegnando un guadagno semplice a ogni esito supponiamo di guadagnare:

- 1€ se esce **Croce** 

- 2€ se esce **Testa**.

  La variabile aleatoria associata è $ X $, che può assumere il valore di 1 o 2 in base all’esito del lancio.

---

## **Valore Atteso**

### **Scenario 1:**

Il **valore atteso $E(X)$** ossia il guadagno medio che ci aspettiamo da un gran numero di ripetizioni di questo esperimento.
	Si calcola come la somma dei prodotti delle probabilità di ciascun esito per il guadagno corrispondente:
$$
E[X] = 1 \times P(C) + 2 \times P(T) = 1 \times \frac{1}{2} + 2 \times \frac{1}{2} = 1.5 \text{€}
$$
<u>Quindi, il guadagno medio atteso per ogni lancio di moneta è 1.5€.</u>

### **Scenario 2:**

Ora, consideriamo uno scenario diverso: lanciamo **tre monete** e guadagniamo **1€ per ogni Testa** che otteniamo.
	Questo esperimento può produrre 0, 1, 2 o 3 Teste, e la variabile casuale associata $ Y $ au>rappresenta il numero di Teste ottenute.</u>

Il numero di Teste che possiamo ottenere segue una **distribuzione binomiale** con parametri $ n = 3 $ (il numero di lanci) e $ p = \frac{1}{2} $ (la probabilità di ottenere Testa):
$$
Y \sim Binom(3, \frac{1}{2})
$$
Il **valore atteso** per $ Y $ è ancora una volta il <u>guadagno medio</u>, e lo calcoliamo sommando i prodotti tra i guadagni e le probabilità corrispondenti:
	Le probabilità di ottenere 0, 1, 2 o 3 Teste sono calcolabili usando la distribuzione binomiale:
$$
E[Y]=\sum_{k=0}^{3} k \times P(Y = k) = \binom{3}{k} \left( \frac{1}{2} \right)^k \left( \frac{1}{2} \right)^{3-k}
$$
dove $ k $ rappresenta il numero di Teste ottenute.

In particolare, abbiamo:

- $ P(Y = 0) = \frac{1}{8} $ per 0 Teste
- $ P(Y = 1) = \frac{3}{8} $ per 1 Testa
- $ P(Y = 2) = \frac{3}{8} $ per 2 Teste
- $ P(Y = 3) = \frac{1}{8} $ per 3 Teste

Il guadagno atteso è dunque:

$$
E[Y] = 0 \times P(Y = 0) + 1 \times P(Y = 1) + 2 \times P(Y = 2) + 3 \times P(Y = 3)\\
E[Y] = 0 \times \frac{1}{8} + 1 \times \frac{3}{8} + 2 \times \frac{3}{8} + 3 \times \frac{1}{8} = 1.5 \, \text{€}
$$
Anche in questo caso, il valore atteso è 1.5€.

---

##### Confronto tra i due scenari

Entrambi gli scenari, sulla base del calcolo del **valore atteso**, <u>sembrano</u> equivalenti: il guadagno medio per ogni partita è di 1.5€.
	Non ce uno scenario preferito rispetto all'altro.
	Tuttavia, i due giochi **non** sono identici dal punto di vista della variabilità dei risultati. Per valutare questa differenza, utilizziamo la **varianza**.
	Se vogliamo scegliere quale scenario sia preferibile, è utile considerare quanto variano i risultati da un lancio all'altro. 

---

##### Rappresenta le masse di probabilità graficamente utilizzando R:

Ricordati di installare prima `ggplot2` #install.packages("ggplot2")

```R
# Carica la libreria ggplot2
library(ggplot2)

# SCENARIO 1, creazione del dataframe con i risultati e le probabilità associate
data <- data.frame(
  outcome = c(1, 2),       # Definizione degli esiti
  probability = c(0.5, 0.5) # Probabilità associate agli esiti
)
#SCENARIO 2
data <- data.frame(
  outcome = c(0,1,2,3),       # Definizione degli esiti
  probability = c(0.125, 0.375,  0.375,0.125) # Probabilità associate agli esiti
)

# Creazione del grafico con segmenti verticali che rappresentano le probabilità
ggplot(data) +
  geom_segment(aes(x = outcome, xend = outcome, y = 0, yend = probability), 
               color = "blue", size = 1.2) +  # Segmenti verticali blu con spessore maggiore
  geom_point(aes(x = outcome, y = probability), 
             color = "red", size = 3) +       # Punti rossi per evidenziare le probabilità
  xlab("Outcome") +                           # Etichetta asse X
  ylab("Probability") +                       # Etichetta asse Y
  ggtitle("Probability of Outcomes") +        # Titolo del grafico
  ylim(0, 1) +                                # Limiti dell'asse Y per la probabilità
  theme_minimal() +                           # Tema minimalista per migliorare l'estetica
  theme(plot.title = element_text(hjust = 0.5)) # Centra il titolo del grafico

```

**Output con il dataframe dello scenario 1, per X:** 

<img src="C:/Users/Bale/Downloads/immaginiTyporaDaSpostare/image-20240913123910534.png" alt="image-20240913123910534" style="zoom:80%;" />

**Output con il dataframe dello scenario 2 per Y:** 

<img src="C:/Users/Bale/OneDrive%20-%20Azienda%20Ospedaliero-Universitaria%20Policlinico%20di%20Modena/Statistica/Sito%20pubblicato/assets/21.png" alt="image-20240913124254653" style="zoom:80%;" />

​	**Osservazione:** Notiamo che $ P(X) $ è più concentrata, ovvero meno "dispersa", rispetto a $ P(Y) $.

In contesti di decisione e teoria del rischio, spesso si preferisce una distribuzione meno dispersa se si ha avversione al rischio. 

##### Perche?

Le persone avverse al rischio tendono a preferire distribuzioni meno disperse, poiché questo implica una maggiore prevedibilità e minore incertezza nei risultati.

- **Distribuzione Concentrata**: In una distribuzione con poca dispersione, la maggior parte dei valori osservati si trova vicino alla media, il che significa che <u>gli esiti saranno più prevedibili e stabili.</u>
  Per una persona avversa al rischio, una distribuzione concentrata è preferibile perché riduce l'incertezza sui guadagni attesi. La prevedibilità è vista come vantaggio, poiché le deviazioni dalla media sono ridotte.

- **Distribuzione Dispersa**: <u>In una distribuzione più dispersa, gli esiti possono variare notevolmente, con una maggiore possibilità di guadagni elevati ma anche di perdite significative.</u>
  Chi è più propenso al rischio potrebbe preferire questo tipo di distribuzione, sperando di ottenere un guadagno maggiore a fronte di una maggiore incertezza.

Per capire meglio la natura della dispersione, possiamo fare uso delle **trasformazioni di variabili aleatorie**, che ci permettono <<u>u>di quantificare quanto i risultati si discostano dal valore atteso.</u>

##### Trasformazioni di Variabili Aleatorie: Misurare la Dispersione

Una trasformazione di una variabile aleatoria è una funzione $g(z)$ applicata a ogni possibile valore di quella variabile aleatoria.
	In questo caso, utilizziamo <u>una trasformazione quadratica</u> <u>per misurare la **dispersione** dei valori rispetto alla media.</u> Quadratica perche ogni scostamento diventa piu' grande quando elevato al quadrato.

Consideriamo le trasformazioni delle variabili aleatorie $ X $ e $ Y $ in base alla funzione:

$$
g(z) = \left(z - \frac{3}{2}\right)^2
$$
Questa funzione misura lo scarto di ciascun valore dalla media $ \frac{3}{2} $, elevandolo al quadrato per evitare che gli scarti negativi e positivi si annullino tra loro.
	Una trasformazione di questo tipo ci permette di esaminare quanto i risultati si discostano in media dal valore atteso.

##### Trasformazioni per $ X $

Nel primo scenario (variabile aleatoria $ X $, dove si riceve 1€ per Croce e 2€ per Testa), calcoliamo la trasformazione $ g(x) $ per ciascun valore possibile:

- Se $ x = 1 $, allora $g(1) = \left(1 - \frac{3}{2}\right)^2 = \frac{1}{4}$

- Se $ x = 2 $, allora  $g(2) = \left(2 - \frac{3}{2}\right)^2 = \frac{1}{4}$

Poiché $ X $ può assumere solo due valori (1 e 2), entrambe le trasformazioni risultano in $ \frac{1}{4} $.

##### Trasformazioni per $ Y $

Nel secondo scenario (variabile aleatoria $ Y $, dove si riceve 1€ per ogni Testa ottenuta lanciando 3 monete), dobbiamo considerare tutti i possibili risultati di $ Y $, che vanno da 0 a 3. <u>Le trasformazioni sono le seguenti</u>:

- Se $ y = 0 $, allora:
  $$
  g(0) = \left(0 - \frac{3}{2}\right)^2 = \frac{9}{4}
  $$

- Se $ y = 1 $, allora:
  $$
  g(1) = \left(1 - \frac{3}{2}\right)^2 = \frac{1}{4}
  $$

- Se $ y = 2 $, allora:
  $$
  g(2) = \left(2 - \frac{3}{2}\right)^2 = \frac{1}{4}
  $$

- Se $ y = 3 $, allora:
  $$
  g(3) = \left(3 - \frac{3}{2}\right)^2 = \frac{9}{4}
  $$

Ora, associamo le probabilità corrispondenti a ciascun valore di $ g(y) $. Le probabilità associate a $ g(y) = \frac{1}{4} $​ sono date da:
$$
P(g(y) = \frac{1}{4}) = P(Y = 1) + P(Y = 2) = \frac{3}{8} + \frac{3}{8} = \frac{3}{4}
$$
Le probabilità associate a $ g(y) = \frac{9}{4} $ sono:
$$
P(g(y) = \frac{9}{4}) = P(Y = 0) + P(Y = 3) = \frac{1}{8} + \frac{1}{8} = \frac{1}{4}
$$


#### Calcolo del Valore Atteso delle Trasformazioni

Ora possiamo calcolare il valore atteso delle trasformazioni $ g(X) $ e $ g(Y) $.

- Per $ X $, poiché entrambi i valori trasformati sono $ \frac{1}{4} $​, il valore atteso sarà semplicemente:
  $$
  E[g(X)] = \frac{1}{4}
  $$

- Per $ Y $, calcoliamo il valore atteso come somma ponderata delle trasformazioni:
  $$
  E[g(Y)] = \frac{1}{4} \times \frac{3}{4} + \frac{9}{4} \times \frac{1}{4}\\
  E[g(Y)] = \frac{3}{16} + \frac{9}{16} = \frac{12}{16} = \frac{3}{4}
  $$

#### Confronto della Dispersione

Notiamo che $ E[g(Y)] = \frac{3}{4} $, che è maggiore di $ E[g(X)] = \frac{1}{4} $.
	Questo ci dice che la dispersione dei risultati nel secondo scenario (lancio di 3 monete) è maggiore rispetto al primo scenario (un singolo lancio di moneta con guadagni variabili), come abbiamo notato nel grafico. 

Di conseguenza, se preferisci una distribuzione più concentrata e quindi una minore incertezza, il primo scenario potrebbe essere preferibile.
	Al contrario, se sei disposto ad accettare una maggiore variabilità per potenzialmente ottenere guadagni diversi, potresti preferire il secondo scenario.

<u>Ricordando che $ \mathfrak{g}(z) = (z - 3/2)^2 $, questa trasformazione misura essenzialmente la deviazione quadratica di $ z $ (che può essere $ x $ o $ y $) dal valore $ 1.5 $ (media).</u>



---

## **Varianza**

La **varianza** di una variabile aleatoria $ X $ rappresenta una misura della dispersione dei valori di $ X $ rispetto alla sua media. **È definita come il valore atteso della deviazione quadratica dalla media**:

$$
\sigma^2 = \text{Var}(X) = \mathbb{E}[(X - \mu_X)^2] \geq 0
$$
Dove $ \mu_X $ è la media di $ X $. La varianza, indicata con $ \sigma^2 $, è sempre maggiore o uguale a zero, poiché la somma dei quadrati delle deviazioni dalla media non può mai essere negativa.
	Più la varianza è grande, maggiore è la dispersione dei dati attorno alla media.

**Nel nostro esempio, confrontiamo le varianze di due scenari di gioco, dove la variabile $ X $ ha una varianza inferiore a quella di $ Y $:**

$
\text{Var}(X) = \frac{1}{4} \quad \text{e} \quad \text{Var}(Y) = \frac{3}{4}
$

Questo ci permette di **concludere che $ X $ ha una distribuzione meno dispersa rispetto a $ Y $**, confermando che il gioco associato a $ P(X) $ è meno rischioso rispetto a quello	associato a $ P(Y) $.

#### Deviazione Standard

La **deviazione standard** di una variabile aleatoria $ X $ è definita come la radice quadrata della varianza:

$$
\sigma_X = \sqrt{\text{Var}(X)}
$$
La deviazione standard fornisce una misura della dispersione nel suo formato originario, ovvero nella stessa unità di misura della variabile aleatoria.

#### Esempio Pratico

Nel caso della variabile $ X $:
$$
\text{Sd}(X) = \sqrt{\frac{1}{4}} = \frac{1}{2} = 0.50 \, \text{€}
$$
Per la variabile $ Y $:
$$
\text{Sd}(Y) = \sqrt{\frac{3}{4}} = 0.87 \, \text{€}
$$
Questo significa che, in media, nel primo scenario il guadagno oscillerà di circa 0.50€ intorno alla media di 1.50€, mentre nel secondo scenario l'oscillazione sarà di 0.87€.
	**Questo conferma che il gioco associato a $ Y $ è più <u>rischioso</u> rispetto a quello di $ X $, con una maggiore variabilità nei risultati.**

##### Proprietà della Varianza

Una delle proprietà fondamentali della varianza riguarda il calcolo della varianza di una variabile aleatoria attraverso il valore atteso del suo quadrato:

$
\text{Var}(X) = \mathbb{E}[X^2] - [\mathbb{E}(X)]^2
$

Questa formula permette di calcolare la varianza a partire dal valore atteso del quadrato della variabile, facilitando i calcoli in alcune situazioni. Vediamo come si ottiene la definizione standard della varianza:
$$
\text{Var}(X) = \mathbb{E}[(X - \mu)^2]
\\= \mathbb{E}[X^2 - 2\mu X + \mu^2] \\= \mathbb{E}(X^2) - 2\mu \mathbb{E}(X) + \mu^2\\
=\mathbb{E}(X^2) − 2μμ + μ^2
$$
Dato che $ \mathbb{E}(X) = \mu $, otteniamo la formula finale:
$$
\text{Var}(X) = \mathbb{E}(X^2) - \mu^2
$$

##### Varianza della Somma di Variabili Aleatorie Indipendenti

Quando si considerano due o più variabili aleatorie indipendenti, la somma delle loro varianze segue una proprietà fondamentale.
	Se $ X $ e $ Y $ sono variabili aleatorie indipendenti, la varianza della loro somma è la somma delle loro varianze:
$$
\text{Var}(X + Y) = \text{Var}(X) + \text{Var}(Y)
$$
Questo teorema si estende anche alla differenza tra due variabili indipendenti:
$$
\text{Var}(X - Y) = \text{Var}(X) + \text{Var}(Y)
$$
Questa proprietà è di fondamentale importanza in molti ambiti, come ad esempio nel calcolo della varianza di portafogli finanziari o nella stima dell'errore di misurazioni combinate.

##### Varianza e Legge dei Grandi Numeri

Un'importante applicazione della varianza si trova nella **Legge dei Grandi Numeri (LGN)**, che afferma che, se $ X_1, X_2, \dots, X_n $ sono variabili aleatorie indipendenti e identicamente distribuite (i.i.d.),
	la media campionaria $ \bar{X}_n $ converge al valore atteso $ \mu $ quando il numero di osservazioni $ n $ diventa molto grande:
$$
\bar{X}_n = \frac{X_1 + X_2 + \dots + X_n}{n}
$$
La varianza della media campionaria è:
$$
\text{Var}(\bar{X}_n) = \frac{\sigma^2}{n}
$$
Questa relazione mostra che, all'aumentare del numero di osservazioni, la varianza della media campionaria diminuisce, rendendo la media più precisa.
	Questo è alla base dell'importanza della grandezza del campione in molte applicazioni statistiche.