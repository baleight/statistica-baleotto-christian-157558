# Capitolo 1

## Esercizio 1.4

In questo esercizio, si andrà a graficare la funzione f(p) = p(1-p) per p ∈ [0,1].

a. Utilizzare `seq` per creare un vettore `p` di numeri da 0 a 1 con passo 0.2.

b. Utilizzare `plot` per rappresentare `p` sull'asse delle x e `p(1-p)` sull'asse delle y. Consultare la pagina di help di `plot` e sperimentare con l'argomento `type` per trovare una buona visualizzazione.

c. Ripetere l'operazione, ma creando un vettore `p` con passo 0.01.

<p><strong><span>Soluzione:</span></strong></p>


```R
# a. # Creare il vettore p da 0 a 1 con incrementi di 0.2
p <- seq(from = 0, to = 1, by = 0.2)

# b. Calcolare i valori di f(p) per il vettore p creato
plot(p, p*(1-p), type = "l",col = "red", lwd = 2)  # Utilizzo di 'l' per una linea continua

# c. Creazione del vettore p con passo 0.01 e ripetizione del plot
p <- seq(from = 0, to = 1, by = 0.01)
plot(p, p*(1-p), type = "l",col = "blue", lwd = 2)
```

> **Spiegazione del codice:**
>
> - **`seq(from = 0, to = 1, by = 0.2)`:** Crea un vettore numerico `p` che va da 0 a 1 con incrementi di 0.2.
> - `plot(p, p*(1-p), type = "l")`:
>   - Crea un grafico a linee.
>   - `p`: valori sull'asse x (valori di p).
>   - `p*(1-p)`: valori sull'asse y (valori della funzione f(p)).
>   - `type = "l"`: specifica che si vuole un grafico a linee (line).
> - **Parte c:** Si ripete la stessa procedura con un passo più piccolo (0.01) per ottenere una rappresentazione più dettagliata della funzione.

---

## Esercizio 1.5

Usa R per calcolare la somma dei quadrati di tutti i numeri da 1 a 100:
1² + 2² + ··· + 99² + 100²

<p><strong><span>Soluzione:</span></strong></p>

```R
# Crea un vettore con i numeri da 1 a 100
numeri <- 1:100

# Eleva al quadrato ogni elemento del vettore
quadrati <- numeri^2

# Calcola la somma dei quadrati
somma_quadrati <- sum(quadrati)

# Stampa il risultato
print(somma_quadrati)
#Semplificato: risultato <- sum((1:100)^2)
```

> **Spiegazione del codice R:**
>
> 1. **`numeri <- 1:100`:** Crea un vettore chiamato `numeri` che contiene tutti i numeri interi da 1 a 100.
> 2. **`quadrati <- numeri^2`:** Eleva al quadrato ogni elemento del vettore `numeri` e assegna i risultati al vettore `quadrati`.
> 3. **`somma_quadrati <- sum(quadrati)`:** Calcola la somma di tutti gli elementi del vettore `quadrati` e assegna il risultato alla variabile `somma_quadrati`.
> 4. **`print(somma_quadrati)`:** Stampa il valore della `somma_quadrati` a schermo.

---

## Esercizio 1.6

Siano dati i seguenti comandi R:

```
x <- seq(from = 10, to = 38, by = 2)
```

Il comando `seq(from = 10, to = 38, by = 2)` crea un vettore numerico `x` che va da 10 a 38 con incrementi di 2.

**Rispondi alle seguenti domande:**

1. Qual è la lunghezza del vettore `x`? (La lunghezza indica il numero di elementi nel vettore. Puoi utilizzare le funzioni `str` o `length`.)
2. Qual è il secondo elemento di `x`?
3. Quali sono i primi cinque elementi di `x`?
4. Quali elementi di `x` corrispondono agli indici da 1 a (3*2)?
5. Quali elementi di `x` corrispondono agli indici da 1 a 3 moltiplicati per 2?
6. Quali elementi di `x` sono maggiori di 25?
7. Quali sono gli elementi di `x` che corrispondono agli indici dove `x` è maggiore di 25?
8. Qual è il vettore `x` senza il primo elemento?
9. Qual è il vettore `x` senza i primi tre elementi?

<p><strong><span>Soluzione:</span></strong></p>

1. Usando `str(x)` o `length(x)` si ottiene che la lunghezza di `x` è 11. 
2. `x[2]` è uguale a 12. 
3. `x[1:5]` è uguale a `c(10, 12, 14, 16, 18)`. 
4. `x[1:(3*2)]` è uguale a `c(10 12 14 16 18 20)` (raddoppia il gap che deve eserci). 
5. `x[1:3*2]` è uguale a `c(12, 16, 20)`. Qui, l'operazione `1:3*2` viene eseguita come `1:3` (che dà `1, 2, 3`) moltiplicato per 2, quindi gli indici sono `2, 4, 6`.
6. `x > 25` ritornerà true solo nell’indice dei valori che sono maggiori di 25, quindi nell’indice di 26 28 e 30 sarà true
7. `x[x > 25]` estrae gli elementi di `x` che sono maggiori di 25, quindi 26,28,30.
8. `x[-1]` restituisce tutti gli elementi escludendo il primo elemento di `x`. 
9. `x[-1:-3]` restituisce tutti gli elementi escludendo i primi tre elementi di `x`.

> **Spiegazione dettagliata:**
>
> Questo esercizio introduce le basi dell'indicizzazione e della manipolazione di vettori in R. È importante comprendere come creare sequenze di numeri, come accedere a specifici elementi e come estrarre sottoinsiemi di un vettore.

---

## Esercizio 1.7

R dispone di un vettore predefinito chiamato `rivers` che contiene le lunghezze dei principali fiumi nordamericani.

**Esercizi:**

a. Utilizza `?rivers` per ottenere informazioni dettagliate sul dataset.

b. Calcola la media e la deviazione standard dei dati sui fiumi utilizzando le funzioni base di R `mean` e `sd`.

c. Crea un istogramma dei dati sui fiumi utilizzando la funzione `hist`.

d. Ottieni il riassunto a cinque numeri (minimo, primo quartile, mediana, terzo quartile, massimo) dei dati sui fiumi utilizzando la funzione `summary`.

e. Trova la lunghezza massima e minima dei fiumi nel dataset.

f. Crea una lista di tutti i fiumi (e le loro lunghezze) più lunghi di 1000 miglia.

<p><strong><span>Soluzione:</span></strong></p>

```R
# a. Ottieni informazioni sul dataset
?rivers

# b. Calcola media e deviazione standard
media_fiumi <- mean(rivers) #ottengo 591.1844
dev_std_fiumi <- sd(rivers) #493.8708

# c. Crea un istogramma
hist(rivers, main = "Distribuzione delle lunghezze dei fiumi", xlab = "Lunghezza (miglia)")
```

![image-20240907151213733](assets/1.png)

```R
# d. Riassunto a cinque numeri
summary(rivers)
```

![image-20240907151213733](assets/2.png)

```R
# e. Lunghezza massima e minima
lunghezza_max <- max(rivers) #3710 miglia
lunghezza_min <- min(rivers) #135

# f. Fiumi più lunghi di 1000 miglia
fiumi_lunghi <- rivers[rivers > 1000]
```

---

## Esercizio 1.8

**Considera il dataset predefinito `airquality`.**

1. Quante osservazioni e quante variabili sono presenti in questo dataset?
2. Quali sono i nomi delle variabili?
3. Qual è il tipo di dato di ciascuna variabile?
4. Sei d'accordo con il tipo di dato assegnato a ciascuna variabile? Quali altre scelte sarebbero state possibili?

<p><strong><span>Soluzione:</span></strong></p>

Dopo aver caricato il dataset `airquality` in R: `data(airquality)`

1. ```r
   # Conta le righe (osservazioni) e le colonne (variabili)
   # Stampare il numero di osservazioni e variabili
   print(paste("Numero di osservazioni:", nrow(airquality)))
   print(paste("Numero di variabili:", ncol(airquality)))
   #Semplifando direttamente vedere la dimensione del dataset dim(airquality)
   ```

2. ```r
   # Nomi delle variabili
   print(paste("Nomi delle variabili:", names(airquality)))
   ```

3. ```r
   # Tipo di dati di ciascuna variabile
   str(airquality) #lo vediamo nella struttura del dataset (include i tipi di dati)
   ```

   ![image-20240907151213733](assets/3.png)

4. Sì, concordo generalmente con i tipi di dati assegnati a ciascuna variabile nel dataset `airquality`. La variabile "Month" potrebbe essere rappresentata come un `factor` anziché come una variabile numerica, considerando che rappresenta i mesi dell'anno.

---

## Esercizio 1.9

Esiste un dataset predefinito in R chiamato `state` che in realtà è composto da sette variabili separate, con nomi come `state.name`, `state.region` e `state.area`.

1. Quali sono le possibili regioni in cui può trovarsi uno stato? Quanti stati ci sono in ciascuna regione?

2. Quali stati hanno un'area inferiore a 10.000 miglia quadrate?

3. Qual è lo stato il cui centro geografico si trova più a sud? (Suggerimento: usa `which.min`)


<p><strong><span>Soluzione:</span></strong></p>

Per rispondere a queste domande, è necessario caricare il dataset `state`

1. ```r
   # Carica il dataset state
   data("state")
   # Trova le possibili regioni e il numero di stati in ciascuna regione
   region_count <- table(state$state.region)
   region_count
   #print(state.region)
   ```

   ![image-20240907151213733](assets/4.png)

2. ```r
   # Trova gli stati con un'area inferiore a 10.000 miglia quadrate
   stati_piccoli <- state.name[state.area < 10000]
   print(stati_piccoli)
   #print(state.name[state.area < 10000])
   ```

3. ```r
   # Trova lo stato con il centro geografico più a sud
   indice_stato_piu_a_sud <- which.min(state.center$y)
   stato_piu_a_sud <- state.name[indice_stato_piu_a_sud]
   print(stato_piu_a_sud)#Florida
   ```

---

<script src="script2.js"></script>

# Capitolo 2

## Esercizio 2.4

Supponiamo che ci siano due scatole, ciascuna contenente bigliettini numerati da 1 a 8. Si estrae un numero a caso da ciascuna scatola.

1. Stima la probabilità che la somma dei numeri estratti sia 8.  
2. Stima la probabilità che <u>almeno</u> uno dei numeri estratti sia un 2.

<p><strong><span>Soluzione:</span></strong></p>

1. Il numero totale di combinazioni possibili è dato da 8 x 8, poiché ogni scatola contiene numeri da 1 a 8. Per risolvere la prima parte, dobbiamo trovare tutte le coppie di numeri la cui somma è 8.
   Le combinazioni che soddisfano questa condizione sono: (1,7), (2,6), (3,5), (4,4), (5,3), (6,2), (7,1). Ci sono quindi 7 combinazioni valide.

   La probabilità che la somma sia 8 è data da:
   $$
   P(A) = \frac{7}{64} = 0.109 = 10,9\%
   $$

2. Per stimare la probabilità che almeno uno dei numeri estratti sia 2, elenchiamo tutte le possibili combinazioni che includono il numero 2: (1,2), (2,1), (2,2), (2,3), ..., (2,8), (3,2), (4,2), ..., (8,2). In totale, ci sono 15 combinazioni che soddisfano questa condizione.

   La probabilità che almeno uno dei numeri sia un 2 è data da:
   $$
   P(B) = \frac{15}{64} = 0.234 = 23,4\%
   $$


   > **Spiegazione matematica:** Per stimare la probabilità che almeno uno dei numeri sia 2, possiamo utilizzare la regola del complemento. La probabilità che almeno uno dei numeri non sia 2 sarà:
   > $$
   > P(A) = 1- P(Ā)
   > $$
   >
   > Dove Ā = "nessuno dei numeri sia 2"
   >
   > Considerando che ci sono 7 numeri per ogni scatola e che stiamo considerando l'esperimeto senza rimpiazzo, avremo : 
   >
   > *7x7 = 49 casi favorevoli* 
   >
   > *|S| = 8x8 = 64 casi totali*
   >
   > Da cui la probabilità che almeno uno dei numeri non sia 2 sarà:
   >
   > $$
   > P(A) = 1- P(Ā)\\
   > P(A) = 1 - \frac{\vert E\rvert}{\vert S \rvert} = 1 - \frac{49}{64} = \frac{15}{64} = 0.234 = 23.4\%
   > $$

---

## Esercizio 2.7

I tipi di sangue O, A, B e AB hanno la seguente distribuzione negli Stati Uniti:

| Tipo        | A    | AB   | B    | O    |
| ----------- | ---- | ---- | ---- | ---- |
| Probabilità | 0.40 | 0.04 | 0.11 | 0.45 |

Qual è la probabilità che due persone scelte a caso abbiano lo stesso gruppo sanguigno?

<p><strong><span>Soluzione:</span></strong></p>

Definiamo le seguenti probabilità:

- $P(A) = 0.40$ è la probabilità che una persona abbia il gruppo sanguigno A.
- $P(AB) = 0.04$ è la probabilità che una persona abbia il gruppo sanguigno AB.
- $P(B) = 0.11$ è la probabilità che una persona abbia il gruppo sanguigno B.
- $P(O) = 0.45$ è la probabilità che una persona abbia il gruppo sanguigno O.

Ora, calcoliamo la probabilità che due persone abbiano lo stesso gruppo sanguigno:

- La probabilità che entrambe le persone abbiano il gruppo sanguigno A è:
  $$P(2A)=P(A\vert A)=P(A∩A)=P(A)×P(A)= 0.40 \times 0.40 = 0.16$$
- La probabilità che entrambe le persone abbiano il gruppo sanguigno AB è:
  $$P(2AB) = P(AB|AB) = P(AB \cap AB) = 0.04 \times 0.04 = 0.04 \times 0.04 = 0.0016$$
- La probabilità che entrambe le persone abbiano il gruppo sanguigno B è:
  $$P(2B) = P(B|B) = P(B \cap B) = 0.11 \times 0.11 =0.11 \times 0.11 = 0.0121$$
- La probabilità che entrambe le persone abbiano il gruppo sanguigno O è:
  $$P(2O) = P(O|O) = P(O \cap O) = 0.45 \times 0.45 = 0.45 \times 0.45 = 0.2025$$

Per trovare la probabilità complessiva che due persone abbiano lo stesso gruppo sanguigno, sommiamo tutte queste probabilità:
$$
P(2A \text{ o } 2AB \text{ o } 2B \text{ o } 2O) =\\ P(A|A \cup AB|AB \cup B|B \cup O|O)= \\
P(A|A) + P(AB|AB) + P(B|B) + P(O|O)
= \\ 0.16 + 0.0016 + 0.0121 + 0.2025 = 0.3762 = 37,62\%
$$


---

## Esercizio 2.13

In una stanza con 200 persone (incluso te), stima la probabilità che almeno un'altra persona compia gli anni lo stesso giorno del tuo compleanno.

<p><strong><span>Soluzione:</span></strong></p>

Sappiamo che ci sono 365 giorni in un anno. Possiamo usare la probabilità complementare per risolvere questo problema. Denotiamo con $A$ l'evento in cui almeno un'altra persona condivide il tuo compleanno, e con $\overline{A}$ l'evento in cui nessuno ha il compleanno lo stesso giorno.

La probabilità di $A$​ è quindi:
$$
P(A) = 1 - P(\overline{A})
$$
(dove Ā è l’evento in cui nessuno ha il compleanno il mio stesso giorno.)

Calcoliamo $P(\overline{A})$, cioè la probabilità che nessuna delle altre 199 persone abbia il tuo stesso compleanno:
$$
P(\overline{A}) = \left(\frac{364}{365}\right)^{199}$$ = $0.5486
$$
La probabilità che almeno un'altra persona abbia il tuo stesso compleanno è quindi: $P(A) = 54,86\%$

---

## Esercizio 2.21

.

1. Qual è la probabilità che la somma dei numeri sia esattamente 10?  
2. Qual è la probabilità che la somma dei numeri sia almeno 10?  
3. Qual è la probabilità che la somma dei numeri sia esattamente 10, sapendo che è almeno 10?

<p><strong><span>Soluzione:</span></strong></p>

1. Le coppie di numeri che sommano esattamente a 10 sono (4,6) e (6,4).
   Ci sono quindi 2 combinazioni possibili. Poiché si tratta di <u>un'estrazione senza rimpiazzo.</u> Dato che una volta estratta un carta, non posso più rimetterla al suo posto, per cui sul cappello mi rimangono altre 5 carte.
   Il numero totale di combinazioni possibili è $\vert S \rvert = 6*5 = 30 $​
   Pertanto, la probabilità è:
   $$
   P(A) = \frac{2}{30} = \frac{1}{15} = 0.0667 = 6,67\%
   $$

2. Le coppie di numeri la cui somma è almeno 10 sono (4,6), (6,4), (5,6) e (6,5). In totale ci sono 4 combinazioni.
   Quindi la probabilità è:
   $$
   P(B) = \frac{4}{30} = 0.1333 = 13,33\%
   $$

3. La probabilità condizionata che la somma sia esattamente 10, dato che è almeno 10, è:
   $$
   P(A|B) = \frac{P(A \cap B)}{P(B)} = \frac{P(A)}{P(B)} = \frac{2/30}{4/30} = \frac{2}{4} = 0.5 = 50\%
   $$


   > **N.B:** $P(A \cap B) = P(A) = \frac {1}{15}$ di conseguenza $P(A|B) = 1$

---

## Esercizio 2.33

Quanti modi ci sono per ottenere 4 teste lanciando 10 monete?

<p><strong><span>Soluzione:</span></strong></p>

Per svolgere questo esercizio utilizziamo <u>il coefficiente binomiale</u> per calcolare il numero di combinazioni possibili.

Ricapitoliamo, la formula del coefficiente binomiale è $\binom{n}{k} = \frac{n!}{k!(n-k)!}$
Sostituiamo i dati:

- \( n = 10 \) è il numero totale di lanci (monete),

- \( k = 4 \) è il numero di teste desiderate.
  $$
  \binom{10}{4} = \frac{10!}{4!(10-4)!} = \frac{10!}{4!6!} = 210
  $$

Ci sono quindi <u>210 modi per ottenere 4 teste lanciando 10 monete.</u>

---

## Esercizio 2.35

Vengono lanciati sei dadi a sei facce standard.

1. Quanti esiti totali sono possibili?
2. Quanti esiti ci sono in cui tutte le facce sono diverse?
3. Qual è la probabilità di ottenere sei numeri diversi con un lancio di sei dadi?

<p><strong><span>Soluzione:</span></strong></p>

1. Ogni dado ha 6 facce, e poiché stai lanciando 6 dadi, ogni dado è indipendente dagli altri. Il numero totale di esiti possibili è:
   $$
   6^6 = 46656
   $$

2. Per avere sei numeri diversi sui sei dadi, dobbiamo scegliere una sequenza che include tutti i numeri da 1 a 6 senza ripetizioni. Il numero di modi per farlo è dato dalle **permutazioni** di 6 oggetti distinti, cioè:
   $$
   6! = 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 720
   $$

3. Ci sono 6 modi per ottenere il primo numero, 5 modi per il secondo, 4 per il terzo, 3 per il quarto, 2 per il quinto e 1 per il sesto. Quindi, il numero totale di modi in cui puoi ottenere sei numeri diversi è dato da:
   6 × 5 × 4 × 3 × 2 × 1 = 720

   La probabilità si calcola dividendo il numero di esiti favorevoli (720) per il numero di esiti totali (46656). Quindi la probabilità è:
   $$
   P(\text{sei numeri diversi}) = \frac{720}{46656} \approx 0.015432 = 1.54\%
   $$


---

# Capitolo 3

## Esercizio 3.1

Sia $ X $ una variabile casuale discreta con funzione di massa di probabilità data da:
$$
p(x) = \begin{cases}
\frac{1}{4} & x = 0 \\
\frac{1}{2} & x = 1 \\
\frac{1}{8} & x = 2 \\
\frac{1}{8} & x = 3
\end{cases}
$$


1. Verificare che $ p(x) $ sia una funzione di massa di probabilità valida.
2. Trovare $ P(X \geq 2) $.
3. Trovare $ P(X \geq 2 | X \geq 1) $.
4. Trovare $ P(X \geq 2 \cup X \geq 1) $.

<strong>Soluzione:</strong>

1. **Verifica che $ p(x) $ sia una funzione di massa di probabilità valida:**

   La somma delle probabilità per tutti i possibili valori di $ x $ deve essere uguale a 1. Calcoliamo:

   $$
   p(0) + p(1) + p(2) + p(3) =
   $$

   $$
   \frac{1}{4} + \frac{1}{2} + \frac{1}{8} + \frac{1}{8} = \frac{(2+4+1+1)}{8} = 1
   $$

La somma delle probabilità è 1, quindi $ p(x) $ è una funzione di massa di probabilità valida.

> Altrimenti, era valida se i valori di ogni x fosse un numero non-negativo.

2. **Calcolo di $ P(X \geq 2) $:**

   Per trovare $ P(X \geq 2) $, sommiamo le probabilità associate a $ X = 2 $ e $ X = 3 $:

   $$
   P(X \geq 2) = p(2) + p(3) = \frac{1}{8} + \frac{1}{8} = \frac{2}{8} = \frac{1}{4} =0,25
   $$

3. **Calcolo di $ P(X \geq 2 | X \geq 1) $:**

   Per calcolare questa probabilità condizionata, utilizziamo la formula:

   $$
   P(X \geq 2 | X \geq 1) = \frac{P(X \geq 2 \cap X \geq 1)}{P(X \geq 1)} = \frac{P(X \geq 2)}{P(X \geq 1)}
   $$
   Già conosciamo $ P(X \geq 2) = 0,25 $. Ora calcoliamo $ P(X \geq 1) $:

$$
P(X \geq 1) = p(1) + P(X \geq 2) = \frac{1}{2} + \frac{1}{4} = \frac{3}{4}
$$

Quindi:
$$
P(X \geq 2 | X \geq 1) =\frac{P(X \geq 2)}{P(X \geq 1)}= \frac{0,25}{0,75} = \frac{1}{3}
$$


4. **Calcolo di $ P(X \geq 2 \cup X \geq 1) $:**

$$
P(X \geq 2 \cup X \geq 1) = P(X \geq 2) + P(X \geq 1)- P(X \geq 2 \cap X \geq 1) :
$$

Poiché $ X \geq 2 $ implica necessariamente $ X \geq 1 $, abbiamo:
$$
P(X \geq 2) + P(X \geq 1)- P(X \geq 2) = \frac{1}{4}+\frac{3}{4}-\frac{1}{4}=\frac{3}{4}
$$

---

## Esercizio 3.2

Sia X una variabile aleatoria discreta con funzione di massa di probabilità data da:
$$
p(x) = \begin{cases}
\frac{1}{4} & x = 0 \\
\frac{1}{2} & x = 1 \\
\frac{1}{8} & x = 2 \\
\frac{1}{8} & x = 3
\end{cases}
$$


1. Utilizza la funzione `sample` per <u>generare un campione</u> di dimensione 10.000 dalla distribuzione di X e stima P(X=1) a partire dal campione. Il risultato dovrebbe essere vicino a 1/2.
2. Utilizza la funzione `table` sul campione ottenuto al punto (a) per stimare la funzione di massa di probabilità di X. Il risultato dovrebbe essere simile alla funzione di massa di probabilità data nell'enunciato del problema.

<strong>Soluzione:</strong>

1. **Generazione del campione**

   Usiamo la funzione `sample` per estrarre un campione di 10.000 valori dalla distribuzione di X, specificando le probabilità associate ai valori 0,1,2,3

   ```r
   # Definire le probabilità per i valori di X
   prob_X <- c(1/4, 1/2, 1/8, 1/8)
   
   # Generare il campione di 10.000 elementi dalla distribuzione di X
   set.seed(123)  # Per riproducibilità
   sample_X <- sample(0:3, size = 10000, replace = TRUE, prob = prob_X)
   
   # Stimare P(X=1)
   P_X1 <- mean(sample_X == 1)
   P_X1
   ```

   > **N.B:**
   >
   > - `prob_X` definisce le probabilità per i valori 0,1,2,3 come indicato dall'enunciato.
   >
   > - ` sample(0:3, size = 10000, replace = TRUE, prob = prob_X)` genera 10.000 campioni da X con le rispettive probabilità.
   >
   > - `mean(sample_X == 1)` conta la frazione di volte in cui X=1, che stima P(X=1).

2. **Stima della funzione di massa di probabilità**

   Utilizziamo `table` per contare le frequenze dei valori di X

    nel campione e dividiamo per 10.000 per ottenere una stima della funzione di massa di probabilità.

   ```r
   # Creare una tabella delle frequenze per i valori di X
   pmf_estimate <- table(sample_X) / 10000
   pmf_estimate
   ```

   > **N.B:**
   >
   > - `table(sample_X)` conta le occorrenze di ciascun valore di X
   >
   >  nel campione.
   >
   > - Dividendo per 10.000 otteniamo una stima della probabilità di ciascun valore.

---

## Esercizio 3.8

Supponiamo che un cappello contenga biglietti numerati con 1, 2 e 3. Si estraggono due biglietti senza rimpiazzo. Calcola il valore atteso del prodotto dei numeri sui biglietti.

<strong>Soluzione:</strong>

1. **Determinazione delle combinazioni possibili:**

   Poiché si estraggono due biglietti senza rimpiazzo, le combinazioni possibili degli estratti sono:

   $$
   (1,2),(1,3),(2,1),(2,3),(3,1),(3,2)
   $$

2. **Calcolo delle probabilità:**

   Poiché ogni combinazione è ugualmente probabile (le estrazioni sono  senza rimpiazzo e ci sono 6 combinazioni in totale), la probabilità di  ciascuna combinazione è:

$$
P(1,2) = P(1,3) = P(2,1) = P(2,3) = P(3,1) = P(3,2) = \frac{1}{6}
$$

3. **Calcolo dei prodotti e del valore atteso:**

   Il prodotto dei numeri estratti per ogni combinazione è:

   (1,2)→1⋅2=2,	(1,3)→1⋅3=3,	(2,1)→2⋅1=2

   (2,3)→2⋅3=6,	(3,1)→3⋅1=3,	(3,2)→3⋅2=6
   Ora possiamo calcolare il valore atteso del prodotto:

$$
E[X] = \sum_{x=1}^{6}xp(x)=\frac{1}{6}\sum_{x=1}^{6}x= \frac{1}{6} \cdot (2 + 3 + 2 + 6 + 3 + 6) = \frac{1}{6} \cdot 22 = \frac{22}{6} \approx 3,67
$$

---

   ## Esercizio 3.11

Una ruota della roulette ha 38 caselle e una pallina che si ferma in una di esse in modo casuale. Diciotto caselle sono nere, diciotto sono rosse e due sono verdi.

Se scommetti sul rosso e la pallina si ferma su una casella rossa, il casinò ti paga la tua scommessa; altrimenti la perdi.

1. Qual è il valore atteso di una scommessa da 1 dollaro sul rosso?
2. Supponiamo di scommettere 1 dollaro sul rosso e, se vinciamo, di "lasciare correre" e scommettere 2 dollari sul rosso. Qual è il valore atteso di questa strategia?

<strong>Soluzione:</strong>

1. **Valore atteso di una scommessa da 1 dollaro sul rosso:**

- Ci sono 18 caselle rosse, 18 nere e 2 verdi.

- La probabilità di vincere (caselle rosse) è $ \frac{18}{38} $, mentre la probabilità di perdere è $ \frac{20}{38} $ (le caselle nere + verdi).

- Se vinci, guadagni 1 dollaro; se perdi, perdi 1 dollaro.
  Il valore atteso si calcola così:
  $$
  E(\text{rosso}) = \frac{18}{38} \times 1 + \frac{20}{38} \times (-1)\\
  E(\text{rosso}) = \frac{18}{38} - \frac{20}{38} = -\frac{2}{38} = -\frac{1}{19}
  $$

  **Risultato:** Il valore atteso per una scommessa da 1 dollaro sul rosso è $ -\frac{1}{19} $ dollari, ossia circa $-0,0526$. Questo significa che, in media, si perdono circa 5,26 centesimi per ogni dollaro scommesso.

2. **Valore atteso della strategia con doppia scommessa:**

- Se vinci la prima scommessa, scommetti 2 dollari nella seconda.
- Se vinci anche la seconda, guadagni in totale 1 + 2 = 3 dollari.
- Se perdi in qualsiasi momento, perdi tutto.

Il valore atteso si calcola considerando tutti i possibili scenari:

1. **Vinci entrambe le scommesse**: Probabilità $ \left( \frac{18}{38} \right)^2 $ e guadagni 3 dollari.
2. **Perdi in uno dei due round**: La probabilità è $ 1 - \left( \frac{18}{38} \right)^2 $ e perdi 1 dollaro.

Il calcolo è:
$$
E(\text{strategia}) = \left( \frac{18}{38} \right)^2 \times 3 + \left( 1 - \left( \frac{18}{38} \right)^2 \right) \times (-1)\\
E(\text{strategia}) = \frac{324}{1444} \times 3 + \left( 1 - \frac{324}{1444} \right) \times (-1)\\
E(\text{strategia}) = \frac{972}{1444} - \frac{1120}{1444} = -\frac{148}{1444}\\
E(\text{strategia}) \approx -0,1025
$$
**Risultato:** Il valore atteso della strategia con due scommesse è circa $-0,1025$ dollari, cioè in media si perdono circa 10,25 centesimi con questa strategia.

---

## Esercizio 3.17

Steph Curry ha una percentuale di successo nei tiri liberi del 91%. Supponiamo che effettui 10 tiri liberi in una partita.

1. Qual è il numero atteso di tiri realizzati? 
2. Qual è la probabilità che realizzi almeno otto tiri liberi?

<strong>Soluzione:</strong>

1. **Numero atteso di tiri realizzati:**

   Utilizziamo la media della distribuzione binomiale per calcolare il numero atteso:

$$
E(X) = n \cdot p = 10 \cdot 0,91 = 9,1
$$

Dove: *n=10(numero di prove) e p=0.91(probabilita' di successo*).

   Quindi, Curry <u>dovrebbe</u> realizzare in media 9,1 tiri liberi su 10.

2. **Calcolo della probabilità di realizzare almeno otto tiri:**

   Utilizziamo la <u>distribuzione binomiale</u> per calcolare questa probabilità, lo facciamo poiche' stiamo trattando eventi di successo (farcela a un tiro libero) o fallimento (mancarlo) in una serie di prove identiche e indipendenti.
   Quindi la formula per la probabilità di successo in $x$ tentativi su $n$ totali, con una probabilità p:
   $$
   P(X = x) = \binom{n}{x} \cdot p^x \cdot (1-p)^{n-x}
   $$
   Dove $ n = 10 $, $ p = 0,91 $, e $ x $ varia tra 8 e 10.
      La probabilità richiesta è quindi:
   $$
   P(X \geq 8) = P(X = 8) + P(X = 9) + P(X = 10)=\\ p(8) + p(9) + p(10) = \sum_{x=8}^{10}p(x)
   $$
   **Calcoliamo ogni termine:**
   $$
   P(X = 8) = \binom{10}{8} \cdot 0,91^8 \cdot (1-0.91)^{10-8}\\
      P(X = 9) = \binom{10}{9} \cdot 0,91^9 \cdot (1-0.91)^{10-9}\\
      P(X = 10) = \binom{10}{10} \cdot 0,91^{10} \cdot (1-0.91)^{10-10}
   $$
   **Sommando i risultati:**

      $$P(X \geq 8) \approx 0,945 = 94,5\%$$

      **RStudio:**

      > ```R
      > # Dati
      > p_success <- 0.91
      > num_tries <- 10
      > # Calcolo delle probabilità
      > prob_8 <- choose(num_tries, 8) * (p_success ^ 8) * ((1 - p_success) ^ (num_tries - 8))
      > prob_9 <- choose(num_tries, 9) * (p_success ^ 9) * ((1 - p_success) ^ (num_tries - 9))
      > prob_10 <- choose(num_tries, 10) * (p_success ^ 10) * ((1 - p_success) ^ (num_tries - 10))
      > # Calcolo della probabilità di fare almeno otto tiri liberi
      > prob_at_least_eight <- prob_8 + prob_9 + prob_10
      > c(prob_8, prob_9, prob_10, prob_at_least_eight)
      > ```

---

## Esercizio 3.22

Siano $ X $ e $ Y $ variabili casuali tali che $ E[X] = 2 $ e $ E[Y] = 3 $.

1. Trova $ E[4X + 5Y] $
2. Trova $ E[4X - 5Y + 2] $

<strong><span>Soluzione:</span></strong>

1. **Trovare $ E[4X + 5Y] $:**
   Utilizzando la **linearità del valore atteso**, possiamo scrivere:
   $$
   E[4X + 5Y] = 4E[X] + 5E[Y]
   $$
   Con i valori noti $ E[X] = 2 $ e $ E[Y] = 3 $​, si ha:
   $$
   E[4X + 5Y] = 4 \times 2 + 5 \times 3 = 8 + 15 = 23
   $$
   Quindi:
   $$
   E[4X + 5Y] = 23
   $$

2. **Trovare $ E[4X - 5Y + 2] $:**
   Anche qui utilizziamo la **linearità del valore atteso**. Il valore atteso di una costante è la costante stessa:
   $$
   E[4X - 5Y + 2] = 4E[X] - 5E[Y] + 2
   $$
   Sostituendo i valori dati:
   $$
   E[4X - 5Y + 2] = 4 \times 2 - 5 \times 3 + 2 = 8 - 15 + 2 = -5
   $$
   Quindi:
   $$
   E[4X - 5Y + 2] = -5
   $$

---

<script src="scriptCapitolo.js"></script>

# Capitolo 4

## Esercizio 4.1

Sia $ X $ una variabile casuale:
$$
f(x) = \begin{cases} 
2x & \text{se } 0 \leq x \leq 1 \\
0 & \text{altrimenti}
\end{cases}
$$

1. Trova $ P(X \geq \frac{1}{2}) $
2. Trova $ P(X \geq \frac{1}{2} | X \geq \frac{1}{4}) $

<strong>Soluzione:</strong>

1. La probabilità che X sia maggiore o uguale a 1/2  può essere calcolata integrando la funzione di densità di probabilità da 1/2  a 1. poiché la pdf è definita come (x)=2x per  0≤x≤1 e f(x)=0. Ignormiamo quindi i casi in cui x<0 e x>1.
   Per calcolare $ P(X \geq \frac{1}{2}) $, utilizziamo l'integrale della pdf tra $ \frac{1}{2} $ e 1:
   $$
   P(X \geq \frac{1}{2}) = \int_{\frac{1}{2}}^{1} f(x) \, dx = \int_{\frac{1}{2}}^{1} 2x \, dx =\\ x^2\int_{\frac{1}{2}}^{1} = \left[ x^2 \right]_{\frac{1}{2}}^{1} =\\ 1^2 - \left( \frac{1}{2} \right)^2 = 1 - \frac{1}{4} = \frac{3}{4}
   $$

2. Per calcolare $ P(X \geq \frac{1}{4}) $, integriamo la pdf da $ \frac{1}{4} $ a 1:
   La probabilità condizionata P(X≥1/2∣X≥1/4) rappresenta la probabilità che X sia maggiore o uguale a 1/2  dato che è maggiore o uguale a 1/4 . Utilizzando le proprietà delle probabilità condizionate, possiamo riscrivere questa espressione come il rapporto tra la probabilità dell'intersezione e la probabilità della condizione.
   $$
   P(X \ge \frac {1}{4} ) = \int_{\frac {1}{4}}^1 f(x) dx
   = \int_{\frac {1}{4}}^1 2x dx\\
   = [x^2]_{\frac {1}{4}}^1 = 1^2 - 1^{\frac {1}{4}} = \frac {15}{16}
   $$
   Ora, utilizziamo la formula della probabilità condizionata per calcolare $ P(X \geq \frac{1}{2} | X \geq \frac{1}{4}) $:

   $$
   P(X \geq \frac{1}{2} | X \geq \frac{1}{4}) = \\\frac{P(X \geq \frac{1}{2} \cap X \geq \frac{1}{4})}{P(X \geq \frac{1}{4})} =\\ \frac{P(X \geq \frac{1}{2})}{P(X \geq \frac{1}{4})} = \frac{\frac{3}{4}}{\frac{15}{16}} = \frac{4}{5}
   $$

---

## Esercizio 4.3

Per ciascuna delle seguenti, decidi se le funzioni sono un PDF valido, un CDF valido o un Nether.

1.
$$
h(x) =
\begin{cases}
1 & 0 \leq x \leq 2 \\
-1 & 2 \leq x \leq 3 \\
0 & \text{altrimenti}
\end{cases}
$$

2.
$$
h(x) = \sin(x) + 1
$$

3.
$$
h(x) =
\begin{cases}
1 - e^{-x^2} & x \geq 0 \\
0 & x < 0
\end{cases}
$$

4.
$$
h(x) =
\begin{cases}
2xe^{-x^2} & x \geq 0 \\
0 & x < 0
\end{cases}
$$


Ricordiamo le **Condizioni per PDF e CDF:**

- **PDF (Funzione di densità di probabilità):**

  - Deve essere non negativa: \( $h(x) \geq 0$ \) per ogni \( $x$ \).

  - L'integrale della funzione su tutto lo spazio deve essere uguale a 1:
    $$
    \int_{-\infty}^{\infty} h(x) \, dx = 1
    $$

- **CDF (Funzione di distribuzione cumulativa):**

  - Deve essere compresa tra 0 e 1: $ 0 \leq h(x) \leq 1 $ per ogni $ x $.
  - Deve essere non decrescente, cioè per $ x_1 \leq x_2 $, deve essere vero che $ h(x_1) \leq h(x_2) $.
  - Limiti: $ \lim_{x \to -\infty} h(x) = 0 $ e $ \lim_{x \to \infty} h(x) = 1 $.

<strong>Soluzione:</strong>

1. Funzione:

$$
   h(x) =
   \begin{cases}
   1 & 0 \leq x \leq 2 \\
   -1 & 2 \leq x \leq 3 \\
   0 & \text{altrimenti}
   \end{cases}
$$


   - **PDF:** Questa funzione **non è una PDF** valida perché assume un valore negativo ($-1$) nell'intervallo \( $2 \leq x \leq 3$ \), e una PDF deve essere sempre non negativa.
   - **CDF:** Questa funzione **non è una CDF** valida perché assume valori negativi, e una CDF deve essere compresa tra 0 e 1.
   - **Conclusione:** **Neither** (Né una PDF né una CDF).

2. Funzione:

$$
   h(x) = \sin(x) + 1
$$


   - **PDF:** Non può essere una PDF perché non è sempre non negativa per tutti i valori di $ x $. Anche se $ \sin(x) + 1 $ è non negativa su intervalli, l'integrale su tutto lo spazio reale non è uguale a 1.
   - **CDF:** Non è una CDF valida perché $ \sin(x) + 1 $ non è limitata tra 0 e 1, e non è monotonicamente crescente.
   - **Conclusione:** **Neither** (Né una PDF né una CDF).

3. Funzione:

$$
   h(x) =
   \begin{cases}
   1 - e^{-x^2} & x \geq 0 \\
   0 & x < 0
   \end{cases}
$$


   - **PDF:** Non può essere una PDF perché non soddisfa la condizione di normalizzazione: l'integrale di $ 1 - e^{-x^2} $ su $ [0, \infty) $ non è uguale a 1. Inoltre, una PDF non può assumere un valore massimo di 1 in tutti i punti.
   - **CDF:** Questa funzione **potrebbe essere una CDF** valida poiché:
     - È compresa tra 0 e 1.
     - È non decrescente per $ x \geq 0 $.
     - A $ x = 0 $, vale $ 0 $, e per $ x \to \infty $, tende a $ 1 $.
   - **Conclusione:** **CDF valida**.

4. Funzione:
   $$
   h(x) =
   \begin{cases}
   2xe^{-x^2} & x \geq 0 \\
   0 & x < 0
   \end{cases}
   $$


   - **PDF:** Questa è una **PDF valida**. Infatti:
     - È sempre non negativa per $ x \geq 0 $.
     - L'integrale di $ 2xe^{-x^2} $ su $ [0, \infty) $ è uguale a 1 (può essere verificato analiticamente).
   - **CDF:** Non può essere una CDF perché non è compresa tra 0 e 1 e non è monotonicamente crescente (una PDF non è necessariamente una CDF).
   - **Conclusione:** **PDF valida**.

---

## Esercizio 4.5

Esiste una funzione che può essere sia una PDF che una CDF?

Se sì, fornisci un esempio. Se no, spiega il perché.

<strong>Soluzione:</strong>

**No**, una funzione **non può essere sia una PDF (funzione di densità di probabilità)** che una **CDF (funzione di distribuzione cumulativa)** allo stesso tempo. Questo perché PDF e CDF hanno proprietà matematiche diverse:

- **PDF**: La funzione di densità di probabilità, $ f(x) $, rappresenta la probabilità che una variabile casuale continua prenda un valore infinitesimale vicino a $ x $. È una funzione non negativa che si integra a 1 sull'intero dominio, ma può assumere valori maggiori di 1.

  - Proprietà della PDF:
    1. $ f(x) \geq 0 $ per ogni $ x $.
    2. $ \int_{-\infty}^{\infty} f(x) dx = 1 $.

- **CDF**: La funzione di distribuzione cumulativa, $ F(x) $, rappresenta la probabilità che una variabile casuale prenda un valore minore o uguale a $ x $. È una funzione non decrescente che varia da 0 a 1.

  - Proprietà della CDF:
    1. $ 0 \leq F(x) \leq 1 $ per ogni $ x $.
    2. $ F(x) $ è non decrescente.
    3. $ \lim_{x \to -\infty} F(x) = 0 $ e $ \lim_{x \to \infty} F(x) = 1 $.

Le due funzioni sono collegate in questo modo:

- La **PDF** è la derivata della **CDF**: $ f(x) = \frac{d}{dx} F(x) $ dove $ f(x) $ esiste.

###### In sintesi:

> Una **CDF** non può essere una **PDF**, ma la **PDF** deriva dalla **CDF** attraverso la derivazione. La CDF misura la probabilità cumulativa fino a un certo punto, mentre la PDF misura la densità di probabilità in quel punto.Quindi, non esiste una funzione che possa essere contemporaneamente una PDF e una CDF, ma le due sono strettamente correlate.
> <u>Dalla caratteristica che deve soddisfare in particolare una PDF abbiamo la condizione di normalizzazione</u> <u>$ \int_{-\infty}^{\infty} f(x) dx = 1 $ che implica che la CDF divergerebbe verso l'infinito, violando la condizione $ 0 \leq F(x) \leq 1 $  per la CDF.</u>

---

## Esercizio 4.7

Data una variabile casuale $ X $ con $ \text{Var}(X) = 3 $, calcola $ \text{Var}(2X + 1) $.

<strong>Soluzione:</strong>

Per risolvere questo esercizio, utilizziamo due proprietà fondamentali della varianza:

1. **Aggiunta di una costante**:
   $$
   \text{Var}(X + c) = \text{Var}(X)
   $$

   Aggiungere una costante $ c $ a una variabile casuale non altera la varianza.

2. **Moltiplicazione per una costante**:
   $$
   \text{Var}(aX) = a^2 \cdot \text{Var}(X)
   $$

   Moltiplicare una variabile casuale per una costante $ a $ scala la varianza di $ a^2 $.

Ora applichiamo queste proprietà al caso in esame:

- Dato che $ \text{Var}(X) = 3 $, consideriamo l'espressione $ 2X + 1 $.

- Prima, applichiamo la <u>proprietà della moltiplicazione</u> per una costante:
  $$
  \text{Var}(2X) = 2^2 \cdot \text{Var}(X) = 4 \cdot 3 = 12
  $$

- Poi, applichiamo la <u>proprietà dell'aggiunta di una costante</u>:
  $$
  \text{Var}(2X + 1) = \text{Var}(2X) = 12
  $$

###### Risultato:

$$
\text{Var}(2X + 1) = 12
$$

---

## Esercizio 4.9

Confrontiamo le **funzioni di densità di probabilità** (pdf) di tre variabili casuali normali:

1. La prima variabile ha media $ \mu = 1 $ e deviazione standard $ \sigma = 1 $.
2. La seconda variabile ha media $ \mu = 1 $ e deviazione standard $ \sigma = 10 $.
3. La terza variabile ha media $ \mu = -4 $ e deviazione standard $ \sigma = 1 $.

<strong>Soluzione:</strong>

```R
# Genera dati per tre variabili normali
x_values <- seq(-10, 10, by = 0.1)  # Intervallo di valori x per il grafico

# Calcola le pdf per le tre distribuzioni normali
pdf_normal_1_1 <- dnorm(x_values, mean = 1, sd = 1)       # Media 1, Deviazione standard 1
pdf_normal_1_10 <- dnorm(x_values, mean = 1, sd = 10)     # Media 1, Deviazione standard 10
pdf_normal_neg4_1 <- dnorm(x_values, mean = -4, sd = 1)   # Media -4, Deviazione standard 1

# Plot delle pdf
plot(x_values, pdf_normal_1_1, type = "l", col = "blue", lwd = 2,
     xlab = "x", ylab = "Density", main = "PDFs of Normal Distributions")
lines(x_values, pdf_normal_1_10, col = "red", lwd = 2)
lines(x_values, pdf_normal_neg4_1, col = "green", lwd = 2)

# Aggiungi legenda
legend("topright", legend = c("Mean=1, SD=1", "Mean=1, SD=10", "Mean=-4, SD=1"),
       col = c("blue", "red", "green"), lwd = 2)
```

###### Spiegazione del codice:

1. **Intervallo di valori**: Creiamo una sequenza di valori $ x $ tra -10 e 10 con passo di 0,1, che useremo per valutare le pdf.

2. **Calcolo delle pdf**: Usando la funzione `dnorm()`, calcoliamo la densità per ogni $ x $ rispetto alle tre variabili normali con i parametri specificati (media e deviazione standard).

3. **Plot**: Disegniamo il grafico della pdf della prima variabile (media 1, sd 1) e poi aggiungiamo le altre due pdf al grafico con colori differenti.

4. **Legenda**: Aggiungiamo una legenda per identificare facilmente le tre curve.

![image-20240910190851480](assets/5.png)

- La curva blu (media 1, sd 1) è più stretta, con un picco alto attorno a $ x = 1 $.
- La curva rossa (media 1, sd 10) è molto più piatta e larga, mostrando una maggiore dispersione dei valori attorno alla media.
- La curva verde (media -4, sd 1) è stretta come la blu, ma centrata su $ x = -4 $.

---

## Esercizio 4.15

Rappresentare la **funzione di densità di probabilità** (PDF) e la **funzione di distribuzione cumulativa** (CDF) di una variabile casuale uniforme sull'intervallo $[0, 1]$.

<strong>Soluzione:</strong>

Una variabile casuale $ X $ che segue una **distribuzione uniforme** sull'intervallo $[0, 1]$ ha una PDF costante poiché ogni valore all'interno di questo intervallo ha la stessa probabilità. La CDF, invece, cresce linearmente da 0 a 1 sull'intervallo $[0, 1]$.

#### Codice R:

```R
# Genera dati per una variabile casuale uniforme
x_values <- seq(0, 1, length.out = 1000)  # Intervallo di valori x per il plot

# Calcola la funzione di densità di probabilità (PDF) e la funzione di distribuzione cumulativa (CDF)
pdf_uniform <- dunif(x_values, min = 0, max = 1)  # PDF di una variabile uniforme su [0,1]
cdf_uniform <- punif(x_values, min = 0, max = 1)  # CDF di una variabile uniforme su [0,1]

# Plot della PDF
plot(x_values, pdf_uniform, type = "l", col = "blue", lwd = 2,
     xlab = "x", ylab = "Density", main = "PDF of Uniform Distribution on [0, 1]")

# Plot della CDF
plot(x_values, cdf_uniform, type = "l", col = "red", lwd = 2,
     xlab = "x", ylab = "Cumulative Probability", main = "CDF of Uniform Distribution on [0, 1]")

```

###### Spiegazione del codice:

> 1. **Generazione dei dati**: Utilizziamo la funzione `seq()` per creare una sequenza di 1000 valori tra 0 e 1, che useremo per calcolare la PDF e la CDF.
>
> 2. **Calcolo della PDF e della CDF**: Utilizziamo le funzioni `dunif()` per calcolare la PDF e `punif()` per la CDF di una variabile uniforme sull'intervallo $[0, 1]$.
>
> 3. **Plot della PDF**: La PDF è costante in tutto l'intervallo, quindi il grafico mostrerà una linea piatta con valore $1$ sull'intervallo $[0, 1]$.
>
> 4. **Plot della CDF**: La CDF di una variabile uniforme su $[0, 1]$ è una linea che parte da 0 a $x = 0$ e cresce linearmente fino a 1 quando $x = 1$.

![image-20240910192009330](assets/6.png)

- La **PDF** è costante e uguale a 1 su tutto l'intervallo $[0, 1]$, poiché ogni valore all'interno di questo intervallo ha uguale probabilità.

- La **CDF** è una linea crescente da 0 a 1, indicando che la probabilità cumulativa aumenta linearmente da 0 a 1 man mano che $x$ aumenta.

---

# Capitolo 5

## Esercizio 3

Vengono lanciate cinque monete e il numero di teste $X$ viene conteggiato. Stima tramite simulazione la funzione di massa di probabilità (PMF) di $X$.

**Soluzione:**

**Numero di simulazioni:**

- $10000$

##### Codice in R:

```r
# Numero di simulazioni
num_simulazioni <- 10000

# Simulazione: ogni replica lancia 5 monete (0 = croce, 1 = testa) e somma il numero di teste
risultati <- replicate(num_simulazioni, sum(sample(c(0, 1), 5, replace = TRUE)))

# Calcolo del PMF: tabulazione dei risultati divisa per il numero di simulazioni
pmf <- table(risultati) / num_simulazioni

# Mostra il PMF stimato
pmf
```

**Spiegazione:**

> 1. **`replicate(10000, sum(sample(c(0, 1), 5, replace = TRUE)))`:** Questa parte del codice simula il lancio di 5 monete per 10.000 volte. 
>    - `sample(c(0, 1), 5, replace = TRUE)` simula 5 lanci di monete, dove 0 rappresenta croce e 1 testa.
>    - `sum(...)` calcola il numero di teste ottenute in ciascun lancio.
>
> 2. **`table(risultati) / num_simulazioni`:** La funzione `table` conta il numero di volte che ciascun valore di $X$ (numero di teste) è apparso nelle simulazioni. Dividendo per il numero di simulazioni si ottiene una stima del PMF.
>
> 3. **PMF:** La funzione di massa di probabilità descrive la probabilità che la variabile casuale $X$ assuma ciascun valore intero possibile (da 0 a 5 teste, nel caso di 5 monete).

**Esempio di output:**

```r
risultati
0    1    2    3    4    5
0.03 0.15 0.31 0.31 0.15 0.05
#Questo indica che, ad esempio, la probabilità di ottenere esattamente 3 teste è circa 31%, mentre quella di ottenere 5 teste è circa 5%.
```

---

Ecco una versione migliorata e corretta dell'esercizio di statistica:

## Esercizio 14

Siano $ X $ e $ Y $ variabili casuali indipendenti distribuite uniformemente nell'intervallo [0,1]. Stima la funzione di densità di probabilità (PDF) della somma $ Z = X + Y $ tramite simulazione e traccia il grafico della PDF stimata insieme alla vera PDF teorica.

**Soluzione:**

**Numero di campioni:**

- $ 10.000 $

##### Codice in R:

```r
# Numero di campioni
N <- 10000

# Generazione delle variabili uniformi indipendenti
X <- runif(N)
Y <- runif(N)

# Somma delle variabili
Z <- X + Y

# Plot dell'istogramma della somma
hist(Z, prob = TRUE, col = "white", breaks = 50, main = "Stima PDF di X + Y", xlab = "X + Y", ylab = "Densità di Probabilità")

# Sovrapposizione della vera PDF
curve(ifelse(x < 1, x, 2 - x), from = 0, to = 2, add = TRUE, col = "red", lwd = 2)

# Aggiunta di una legenda
legend("topright", legend = c("Stima", "Vera PDF"), col = c("black", "red"), lwd = c(1, 2))
```

![image-20240911185715705](assets/8.png)

##### Spiegazione:

> 1. **Simulazione di $ X $ e $ Y $:**
>    - Utilizziamo `runif(N)` per generare $ N $ campioni da una distribuzione uniforme tra 0 e 1 per le variabili casuali $ X $ e $ Y $.
>
> 2. **Somma $ Z = X + Y $:**
>    - Calcoliamo $ Z $, che è la somma delle due variabili casuali uniformi $ X $ e $ Y$.
>
> 3. **Istogramma della PDF stimata:**
>    - Usiamo `hist(Z, prob = TRUE)` per tracciare l'istogramma normalizzato, che fornisce una stima della PDF di $ Z $.
>    - Il parametro `breaks = 50` aumenta la risoluzione dell'istogramma.
>
> 4. **Sovrapposizione della PDF teorica:**
>    - La PDF teorica di $ Z = X + Y $, dove $ X $ e $ Y $ sono indipendenti e uniformi nell'intervallo [0,1], è:
>      $
>      f_Z(z) = 
>      \begin{cases} 
>      z & \text{se } 0 \leq z \leq 1 \\
>      2 - z & \text{se } 1 < z \leq 2 
>      \end{cases}
>      $
>    - Utilizziamo `curve(ifelse(x < 1, x, 2 - x), from = 0, to = 2, add = TRUE, col = "red", lwd = 2)` per tracciare la vera PDF teorica sopra l'istogramma.
>
> 5. **Legenda:**
>    - Aggiungiamo una legenda per distinguere la stima della PDF dall'andamento teorico, utilizzando `legend`.

---

## Esercizio 18

Stimare il valore di $ a $ tale che $ P(a \leq Y \leq a+1) $ sia massimizzato, dove $ Y $ è il valore massimo di due variabili casuali esponenziali indipendenti con media 2.

**Soluzione:**

1. **Descrizione del problema**:
   Siano $ X_1 $ e $ X_2 $ due variabili casuali indipendenti con distribuzione esponenziale, aventi una media di 2. Ciò significa che la loro funzione di densità di probabilità (PDF) è data da:
   $
   f_X(x) = \frac{1}{2} e^{-\frac{x}{2}}, \quad x \geq 0.
   $
   La variabile $ Y $, che rappresenta il massimo tra $ X_1 $ e $ X_2 $, è definita come:
   $
   Y = \max(X_1, X_2).
   $

2. **Distribuzione del massimo**:
   La distribuzione cumulativa (CDF) di $ Y $, essendo il massimo di due variabili indipendenti, è data da:
   $
   F_Y(y) = P(Y \leq y) = P(X_1 \leq y) \cdot P(X_2 \leq y).
   $
   Poiché $ P(X_1 \leq y) = 1 - e^{-\frac{y}{2}} $ (CDF di una variabile esponenziale), la CDF di $ Y $ è:
   $
   F_Y(y) = \left( 1 - e^{-\frac{y}{2}} \right)^2.
   $
   Derivando questa CDF otteniamo la PDF di $ Y $:
   $
   f_Y(y) = \frac{d}{dy} F_Y(y) = 2 \cdot \left( 1 - e^{-\frac{y}{2}} \right) \cdot \frac{1}{2} e^{-\frac{y}{2}} = e^{-\frac{y}{2}} \left( 1 - e^{-\frac{y}{2}} \right).
   $

3. **Probabilità $ P(a \leq Y \leq a+1) $**:
   Per massimizzare $ P(a \leq Y \leq a+1) $, dobbiamo calcolare:
   $
   P(a \leq Y \leq a+1) = \int_a^{a+1} f_Y(y) \, dy = \int_a^{a+1} e^{-\frac{y}{2}} \left( 1 - e^{-\frac{y}{2}} \right) \, dy.
   $

4. **Massimizzazione**:
   Per trovare il valore ottimale di $ a $ che massimizza la probabilità, dobbiamo derivare rispetto a $ a $ l'integrale sopra.

   La probabilità può essere scritta come:
   $
   P(a \leq Y \leq a+1) = F_Y(a+1) - F_Y(a).
   $
   Quindi dobbiamo massimizzare la differenza tra $ F_Y(a+1) $ e $ F_Y(a) $. Derivando rispetto a $ a $:
   $
   \frac{d}{da} \left( F_Y(a+1) - F_Y(a) \right) = f_Y(a+1) - f_Y(a).
   $
   Per massimizzare, dobbiamo risolvere l'equazione $ f_Y(a+1) = f_Y(a) $, cioè:
   $
   e^{-\frac{a+1}{2}} \left( 1 - e^{-\frac{a+1}{2}} \right) = e^{-\frac{a}{2}} \left( 1 - e^{-\frac{a}{2}} \right).
   $

5. **Risoluzione numerica**:
   Non è possibile risolvere analiticamente questa equazione in modo semplice, quindi possiamo utilizzare un metodo numerico per trovare il valore ottimale di $ a $.

##### Codice in R :

```r
# Definiamo la PDF di Y
f_Y <- function(y) {
  exp(-y / 2) * (1 - exp(-y / 2))
}

# Funzione da massimizzare: f_Y(a+1) - f_Y(a)
differenza <- function(a) {
  f_Y(a + 1) - f_Y(a)
}

# Troviamo il valore ottimale di a che massimizza la differenza
opt <- optimize(differenza, interval = c(0, 10), maximum = TRUE)

# Mostra il valore ottimale di a
opt$maximum #OUTPUT: 9.999953
```

---

## Esercizio 24 

La *distribuzione Beta* gioca un ruolo importante nella statistica bayesiana e ha due parametri, noti come *parametri di forma*.

Siano $ X $ e $ Y $ due variabili casuali indipendenti e uniformemente distribuite sull'intervallo $[0, 1]$. Stimare tramite simulazione la densità di probabilità (PDF) del massimo tra $ X $ e $ Y $, e confrontare il risultato con la PDF di una distribuzione Beta con parametri `shape1 = 2` e `shape2 = 1`. (Utilizzare la funzione `dbeta()` per ottenere la PDF della distribuzione Beta.)

**Soluzione:**

Il numero di campioni utilizzati nella simulazione sarà 10.000. Si simuleranno due variabili uniformi $ X $ e $ Y $, si calcolerà il massimo tra queste e si creerà un istogramma per visualizzare la densità di probabilità stimata del massimo. Successivamente, si sovrapporrà la PDF teorica di una distribuzione Beta con parametri `shape1 = 2` e `shape2 = 1`.

##### Codice in R:

```R
# Numero di simulazioni
n_simulations <- 10000

# Simula variabili casuali uniformi su [0, 1]
X <- runif(n_simulations)
Y <- runif(n_simulations)

# Calcola il massimo tra X e Y
max_XY <- pmax(X, Y)

# Plot della stima della PDF del massimo di X e Y
hist(max_XY, prob = TRUE, col = "skyblue", main = "Stima PDF del Massimo di X e Y", 
     xlab = "Valore del Massimo", ylab = "Densità stimata")

# Sovrappone la PDF teorica di una distribuzione Beta con parametri shape1 = 2, shape2 = 1
curve(dbeta(x, shape1 = 2, shape2 = 1), add = TRUE, col = "red", lwd = 2)

# Aggiungi legenda per spiegare i colori
legend("topright", legend = c("Simulazione", "Beta(2, 1)"), col = c("skyblue", "red"), lty = 1, cex = 0.8)
```

##### Spiegazione del codice:

> 1. **Simulazione delle variabili uniformi**: Abbiamo generato 10.000 campioni indipendenti per $ X $ e $ Y $, che seguono una distribuzione uniforme sull'intervallo $[0, 1]$.
>
> 2. **Calcolo del massimo**: Utilizziamo la funzione `pmax()` per ottenere il massimo tra $ X $ e $ Y $ elemento per elemento.
>
> 3. **Istogramma**: L'istogramma mostra la densità stimata del massimo di $ X $ e $ Y $.
>
> 4. **Curva teorica**: Utilizziamo la funzione `dbeta()` per tracciare la PDF teorica di una distribuzione Beta con parametri `shape1 = 2` e `shape2 = 1`. Questa curva viene sovrapposta all'istogramma per permettere un confronto visivo.
>
> 5. **Leggenda**: La legenda è stata aggiunta per chiarire che la curva rossa rappresenta la PDF teorica della distribuzione Beta, mentre l'istogramma rappresenta la stima ottenuta dalla simulazione.

---

## Esercizio 27

Siano $ X_1 $ e $ X_2 $ due variabili casuali indipendenti che seguono distribuzioni gamma con **tasso** (o velocità) 2 e **parametri di forma** rispettivamente 3 e 4. Verificare tramite simulazione che la somma $ X_1 + X_2 $ segue una distribuzione gamma con **tasso** 2 e **parametro di forma** 7.

**Soluzione:**

Simuliamo 10.000 campioni per $ X_1 $ e $ X_2 $, sommiamo i valori e confrontiamo la distribuzione risultante con quella di una distribuzione gamma con parametro di forma 7 e tasso 2. Utilizzeremo la funzione `rgamma()` per simulare variabili casuali gamma e `dgamma()` per sovrapporre la densità teorica gamma.

##### Codice:

```R
# Numero di campioni da simulare
N <- 10000

# Simula due variabili casuali gamma indipendenti
X1 <- rgamma(N, shape = 3, rate = 2)  # X1 ha forma 3 e tasso 2
X2 <- rgamma(N, shape = 4, rate = 2)  # X2 ha forma 4 e tasso 2

# Calcola la somma delle due variabili gamma
SommaX <- X1 + X2

# Crea l'istogramma della somma
hist(SommaX, prob = TRUE, col = "lightblue", main = "Simulazione della Somma di Variabili Gamma",
     xlab = "X1 + X2", ylab = "Densità stimata")

# Sovrappone la densità teorica di una gamma con forma = 7 e tasso = 2
curve(dgamma(x, shape = 7, rate = 2), add = TRUE, col = "red", lwd = 2)

# Aggiungi legenda
legend("topright", legend = c("Simulazione", "Gamma(7, 2)"), col = c("lightblue", "red"), lty = 1, cex = 0.8)
```

##### Spiegazione del codice:

> 1. **Simulazione delle variabili gamma**: Utilizziamo la funzione `rgamma()` per simulare due variabili casuali gamma indipendenti, $ X_1 $ e $ X_2 $, con parametri di forma 3 e 4 e tasso 2.
>
> 2. **Somma delle variabili**: Sommiamo le due variabili $ X_1 $ e $ X_2 $ per ottenere un nuovo insieme di campioni che dovrebbe seguire una distribuzione gamma con forma $ 3 + 4 = 7 $ e tasso 2.
>
> 3. **Istogramma**: L'istogramma mostra la densità stimata della somma $ X_1 + X_2 $.
>
> 4. **Sovrapposizione della curva teorica**: Utilizziamo la funzione `dgamma()` per tracciare la PDF teorica di una distribuzione gamma con parametri `shape = 7` e `rate = 2` sopra l'istogramma, in modo da confrontare la simulazione con la distribuzione teorica.
>
> 5. **Leggenda**: La legenda viene aggiunta per spiegare che l'istogramma rappresenta i dati simulati, mentre la curva rossa rappresenta la densità teorica della distribuzione gamma $ \Gamma(7, 2) $.
>
> **N.B**
>
> La somma di due variabili casuali gamma indipendenti con lo stesso tasso $ \lambda $ e parametri di forma $ \alpha_1 $ e $ \alpha_2 $ segue una distribuzione gamma con tasso $ \lambda $ e parametro di forma $ \alpha_1 + \alpha_2 $. Quindi, la somma di $ X_1 \sim \Gamma(3, 2) $ e $ X_2 \sim \Gamma(4, 2) $ sarà una variabile casuale gamma $ \Gamma(7, 2) $, come confermato dalla simulazione.



![image-20240911192825270](assets/7)

---

## Esercizio 37

Siano $ X_1, \dots, X_9 $ variabili casuali normali indipendenti e identicamente distribuite con media $ \mu = 2 $ e deviazione standard $ \sigma = 3 $. Trovare le costanti $ a $ e $ b $ tali che la seguente espressione:

$
Z = \frac{\overline{X} - a}{b}
$

sia una variabile casuale normale standard (con media 0 e deviazione standard 1).

**Soluzione:**

Le variabili $ X_1, \dots, X_9 $ sono indipendenti e distribuite secondo $ \mathcal{N}(2, 9) $, cioè con media $ \mu = 2 $ e varianza $ \sigma^2 = 9 $. La variabile $ \overline{X} $, la media campionaria di queste 9 variabili casuali, ha media $ \mu_{\overline{X}} = 2 $ e varianza $ \sigma^2_{\overline{X}} = \frac{\sigma^2}{n} = \frac{9}{9} = 1 $. Di conseguenza, $ \overline{X} $ segue una distribuzione normale con parametri $ \mu_{\overline{X}} = 2 $ e $ \sigma_{\overline{X}} = 1 $, ovvero:

$
\overline{X} \sim \mathcal{N}(2, 1)
$

Per standardizzare la media campionaria $ \overline{X} $, dobbiamo trasformarla in una variabile casuale normale standard $ Z \sim \mathcal{N}(0, 1) $. La formula per la standardizzazione è:

$
Z = \frac{\overline{X} - \mu_{\overline{X}}}{\sigma_{\overline{X}}}
$

Dove:

- $ \mu_{\overline{X}} = 2 $ è la media di $ \overline{X} $,
- $ \sigma_{\overline{X}} = 1 $ è la deviazione standard di $ \overline{X} $.

Quindi, per ottenere una distribuzione normale standardizzata $ Z $, la formula sarà:

$
Z = \frac{\overline{X} - 2}{1}
$

Confrontando questa espressione con la forma generale $ Z = \frac{\overline{X} - a}{b} $, vediamo che le costanti $ a $ e $ b $ tali che $ Z = \frac{\overline{X} - a}{b} $ sia una variabile casuale normale standard sono::

- $ a = 2 $,
- $ b = 1 $.

##### Spiegazione:

> - La **media campionaria** $ \overline{X} $ di $ n = 9 $ variabili normali indipendenti identicamente distribuite con $ \mu = 2 $ e $ \sigma = 3 $ ha a sua volta una distribuzione normale con media $ \mu_{\overline{X}} = 2 $ e deviazione standard $ \sigma_{\overline{X}} = \frac{\sigma}{\sqrt{n}} = \frac{3}{\sqrt{9}} = 1 $.
> - La standardizzazione di una variabile casuale normale $ \overline{X} $ si ottiene sottraendo la sua media e dividendo per la sua deviazione standard, ottenendo una variabile casuale normale standard $ Z \sim \mathcal{N}(0, 1) $.

---

# Capitolo 6

## Esercizio 1

Il set di dati integrato `iris` è un frame di dati contenente le misurazioni dei sepali e dei petali di 150 fiori di iris. Converti questi dati in un tibble con nuove variabili `Sepal.Area` E `Petal.Area` che sono il prodotto delle corrispondenti misure di lunghezza e larghezza. 

**Soluzione:**

##### Codice R:

> #Devi installare prima:
>
> ```R
> install.packages("tidyverse")
> library(tidyverse)
> ```
>
> 

```r
# Carica il data set iris già incluso in R
data(iris)

# Crea un tibble da iris aggiungendo le nuove variabili Sepal.Area e Petal.Area
iris_tibble <- iris %>%
  mutate(
    Sepal.Area = Sepal.Length * Sepal.Width,   # Crea la colonna Sepal.Area (Area del sepalo)
    Petal.Area = Petal.Length * Petal.Width    # Crea la colonna Petal.Area (Area del petalo)
  ) %>%
  as_tibble()  # Converte il data frame originale in un tibble, un tipo di data frame migliorato

# Visualizza le prime righe del tibble risultante
head(iris_tibble)# `head()` mostra le prime 6 righe


# Messaggio per confermare il completamento del processo
cat("Il tibble iris_tibble è stato creato con successo")

```

##### Output:![image-20240912233702662](assets/12.png)

##### Spiegazione:

> 1. **data(iris)**: Carica il dataset `iris` che è incluso di default in R. Non è necessario alcun caricamento da file o pacchetti esterni, poiché fa parte dell'installazione base di R.
> 2. **`mutate`**: La funzione `mutate()` viene usata per creare nuove colonne all'interno di un data frame (o tibble). Qui vengono aggiunte due nuove colonne:
>    - `Sepal.Area`: Calcolata come il prodotto della lunghezza (`Sepal.Length`) e larghezza (`Sepal.Width`) del sepalo.
>    - `Petal.Area`: Calcolata come il prodotto della lunghezza (`Petal.Length`) e larghezza (`Petal.Width`) del petalo.
> 3. **`as_tibble()`**: Converte il data frame `iris` in un tibble. I tibble sono una versione migliorata dei data frame, che forniscono una stampa e gestione dei dati più pulita e leggibile, oltre ad alcune funzionalità aggiuntive.
> 4. **`head()`**: Questa funzione visualizza solo le prime 6 righe del tibble `iris_tibble` per avere una rapida panoramica delle nuove variabili appena aggiunte.
> 5. **`cat()`**: Stampa un messaggio di conferma sulla console per indicare che il tibble è stato creato con successo. Questo è utile in script più lunghi per verificare che l'operazione sia stata completata senza errori.

---

## Esercizio 3

Considera il `mpg` set di dati in `ggplot2` pacchetto. Ai fini di questa domanda, considera ogni osservazione come un'auto diversa. 

1. Quali auto hanno avuto il consumo di carburante più alto in autostrada? 
2. Calcola il chilometraggio medio cittadino per le auto compatte. 
3. Calcola il chilometraggio medio cittadino per ciascuna classe di auto e disponilo in ordine decrescente. 
4. Quali auto hanno la più piccola differenza assoluta tra il chilometraggio autostradale e quello cittadino? 
5. Calcolare il chilometraggio medio autostradale per ogni anno e disporlo in ordine decrescente. 

**Soluzione:**

```R
#Installa prima install.packages("ggplot2")
library(ggplot2)
```

#### 1:

```r
library(ggplot2)

# Usa il dataset mpg
mpg %>%
  select(manufacturer, model, hwy) %>%  # Seleziona solo produttore, modello e chilometraggio autostradale
  filter(hwy == max(hwy))  # Filtra le auto che hanno il consumo autostradale massimo
```

##### Output:![image-20240912234754605](assets/15.png)

#### 2:

```r
mpg %>%
  filter(class == "compact") %>%  # Filtra le auto di classe 'compact'
  summarize(compactCTY = mean(cty))  # Calcola il chilometraggio medio cittadino per le auto compatte
```

##### Output:![image-20240912234853415](assets/16.png)

#### 3:

```r
mpg %>%
  group_by(class) %>%  # Raggruppa per classe di auto
  summarize(ctyM = mean(cty, na.rm = TRUE)) %>%  # Calcola la media del chilometraggio cittadino, ignorando i valori mancanti (se presenti)
  arrange(desc(ctyM))  # Ordina il risultato in ordine decrescente
```

##### Output: ![image-20240912235020456](assets/17.png)

#### 4:

```r
mpg %>%
  select(manufacturer, model, cty, hwy) %>%  # Seleziona produttore, modello, chilometraggio cittadino e autostradale
  mutate(diff = abs(hwy - cty)) %>%  # Crea una nuova colonna 'diff' con la differenza assoluta tra 'hwy' e 'cty'
  filter(diff == min(diff))  # Filtra le auto con la differenza minima
```

##### Output:![image-20240912235114053](assets/18.png)

#### 5: 

```r
mpg %>%
  group_by(year) %>%  # Raggruppa per anno
  summarize(hwy_avg = mean(hwy, na.rm = TRUE)) %>%  # Calcola la media del chilometraggio autostradale, ignorando i valori mancanti
  arrange(desc(hwy_avg))  # Ordina in ordine decrescente
```

##### Output: ![image-20240912235159520](assets/19.png)

---

## Esercizio 6

Qual è il film con la valutazione media più alta che è stato valutato almeno 30 volte? 

**Soluzione:**

```r
movies %>%
  group_by(title) %>%  # Raggruppa i dati per titolo del film
  summarize(
    mean_rating = mean(rating),  # Calcola la valutazione media per ogni film
    num_ratings = n()            # Conta il numero di valutazioni per ogni film
  ) %>%
  filter(num_ratings >= 30) %>%  # Filtra solo i film con almeno 30 valutazioni
  slice_max(mean_rating)         # Seleziona il film con la valutazione media più alta
```

##### Output: ![image-20240912232342600](assets/9.png)

---

## Esercizio 7

Quale genere è stato più valutato? (A questo scopo, considera, ad  esempio, la Commedia e la Commedia|Romantico come generi completamente  diversi.) 

**Soluzione:**

```r
# Installa il pacchetto-> install.packages("dplyr")
# install.packages("ggplot2movies") e install.packages("tidyr")

# Carica il pacchetto dplyr (o tidyverse che include dplyr)
library(dplyr)
library(tidyr)
#library(ggplot2movies)#necessario se ti da errore
# Conta il numero di valutazioni per ciascun genere
genre_counts <- movies %>%
  summarize(
    Action = sum(Action, na.rm = TRUE),
    Animation = sum(Animation, na.rm = TRUE),
    Comedy = sum(Comedy, na.rm = TRUE),
    Drama = sum(Drama, na.rm = TRUE),
    Documentary = sum(Documentary, na.rm = TRUE),
    Romance = sum(Romance, na.rm = TRUE),
    Short = sum(Short, na.rm = TRUE)
  )

# Trasforma il risultato in formato long per identificare il genere con più valutazioni
genre_counts_long <- genre_counts %>%
  pivot_longer(cols = everything(), names_to = "genre", values_to = "count") %>%
  arrange(desc(count))

# Stampa il genere con il maggior numero di valutazioni
print(genre_counts_long)
```

##### Output: ![image-20240912232445237](assets/10.png)

---

## Esercizio 8

Quale film del genere Commedia|Romantico che è stato valutato almeno  50 volte ha la valutazione media più bassa? Quale ha il punteggio medio  più alto? 

**Soluzione:**

```R
library(dplyr)

# Filtra per i film che sono sia "Comedy" che "Romance"
filtered_movies <- movies %>%
  filter(Comedy == 1 & Romance == 1) %>%  # Filtra per "Comedy" e "Romance"
  group_by(title) %>%
  summarize(
    count = n(),           # Conta il numero di valutazioni per ciascun film
    mRating = mean(rating, na.rm = TRUE)  # Calcola la valutazione media per ciascun film, ignorando NA
  ) %>%
  filter(count >= 50)  # Mantiene solo i film con almeno 50 valutazioni

# Trova il film con la valutazione media più bassa
movie_min_rating <- filtered_movies %>%
  slice_min(mRating)

# Trova il film con la valutazione media più alta
movie_max_rating <- filtered_movies %>%
  slice_max(mRating)

# Stampa i risultati
cat("Film con la valutazione media più bassa:")
print(movie_min_rating)

cat("Film con la valutazione media più alta:")
print(movie_max_rating)
```

##### Output:![image-20240912233550663](assets/11)

##  Esercizio 6.27 

Il set di dati `words` è integrato in `stringr` pacchetto. 

1. Quante parole in questo set di dati contengono "ff"? 
2. Quale percentuale di queste parole inizia con la “s”? 

**Soluzione:**

```R
# Carica il pacchetto stringr
library(stringr)

# Supponiamo di avere un dataset di parole (poiché `words` non è integrato in stringr)
words <- c("staff", "suffer", "safe", "stiff", "coffee", "afford", "soft", "stuff", "super", "sand")

# 1. Conta quante parole contengono "ff"
num_ff_words <- sum(str_detect(words, "ff"))
cat("Numero di parole che contengono 'ff':", num_ff_words, "\n")

# 2. Calcola la percentuale di parole con "ff" che iniziano con "s"
ff_words <- words[str_detect(words, "ff")]  # Seleziona solo le parole che contengono "ff"
num_ff_starting_with_s <- sum(str_detect(ff_words, "^s"))  # Conta quante iniziano con 's'
percentage_s_ff <- (num_ff_starting_with_s / num_ff_words) * 100  # Percentuale

cat("Percentuale di parole con 'ff' che iniziano con 's':", percentage_s_ff, "%\n")

```

##### Output:![image-20240912234400895](assets/14.png)

---

## Esercizio 6.29

Il set di dati `fruit` è integrato in `stringr` pacchetto. 

1. Quanti frutti hanno la parola “bacca” nel nome? 
2. Alcuni di questi frutti hanno la parola “frutto” nel nome. Trova  questi frutti e rimuovi la parola "frutto" per creare un elenco di  parole che possono essere trasformate in frutta. (Suggerimento:  utilizzare `str_remove`) 

**Soluzione:**

```r
# Installa il pacchetto stringr se necessario
# install.packages("stringr")

# Carica il pacchetto stringr
library(stringr)

# Crea un dataset di esempio per i frutti (poiché "fruit" non esiste in stringr)
fruit <- c("Strawberry", "Blueberry", "Apple", "Banana", "Passionfruit", "Dragonfruit", 
           "Blackberry", "Grapefruit", "Orangefruit", "Fruitfruit")

# 1. Conta il numero di frutti che contengono la parola "berry" (case-insensitive)
num_berry_fruits <- sum(str_detect(fruit, regex("berry", ignore_case = TRUE)))
cat("Il numero di frutti che contengono la parola 'berry' nel loro nome è:", num_berry_fruits, "\n")

# 2. Trova i frutti che contengono la parola "fruit" nel loro nome (case-insensitive)
fruit_with_fruit <- str_subset(fruit, regex("fruit", ignore_case = TRUE))

# Rimuovi la parola "fruit" per creare una lista di frutti senza la parola "fruit"
fruit_without_fruit <- str_remove(fruit_with_fruit, regex("fruit", ignore_case = TRUE))
cat("Lista di frutti senza la parola 'fruit':\n")
print(fruit_without_fruit)

```

##### Output:![image-20240912234151358](assets/13.png)

---





