import React from 'react';
import '../../styles/global.less';
import '../../styles/home.less';
import divider from '../../images/divider.svg';
import Header from './../header';
import Footer from './../footer';
import m7newssentiment from '../../images/m7newssentiment.png';
import autoresearchweek32 from '../../images/autoresearch-week3-2.png';
import autoresearchweek33 from '../../images/autoresearch-week3-3.png';
import autoresearchweek42 from '../../images/autoresearch-week4-2.png';
import autoresearchweek51 from '../../images/autoresearch-week5-1.png';
import autoresearchweek52 from '../../images/autoresearch-week5-2.png';
import autoresearchweek6 from '../../images/autoresearch-week6.png';

const AutoresearchProject = () => {
  return (
    <>
      <Header />
      <div className='centered-text'>
        <h3 className='h3' style={{ marginTop: '2rem' }}>
          Autoresearch Project: Agentic AI for Rapid ML Model Tuning
        </h3>

        {/* Autoresearch Project */}
        {/* Autoresearch Project */}
        {/* Autoresearch Project */}
        <h4 className='h4'>Northwestern University</h4>
        <p className='paragraph'>
          Applying autoresearch to predict next-day stock price direction using
          news sentiment — Created a custom dataset with BigQuery through
          joining news sentiment and yfinance data, then built an agentic
          workflow using Claude to enable rapid hyperparameter tuning and ML
          model evaluation, ultimately producing a reproducible negative result.
          Conducted feature engineering, ablation testing, failure analysis, and
          stability checks.
        </p>

        <p className='paragraph'>
          <i>Tools used: </i>
          Machine learning, BigQuery, Claude as an AI agent, Data wrangling
        </p>

        <p className='paragraph'>
          <i>The background: </i>
          In March 2026, Andrej Karpathy published a new open source project on{' '}
          <a href='https://github.com/karpathy/autoresearch' target='_blank'>
            autoresearch
          </a>
          . As he explains, the idea works like this: "give an AI agent a small
          but real LLM training setup and let it experiment autonomously
          overnight. It modifies the code, trains for 5 minutes, checks if the
          result improved, keeps or discards, and repeats. You wake up in the
          morning to a log of experiments and (hopefully) a better model." For
          Northwestern University's STAT 390 data science major capstone class,
          our professor provided us with one requirement: "Goal: Turn a vague
          project idea into a disiplined, realistic, and evaluable 8-week
          autoresearch project."
        </p>
        <p className='paragraph'>
          <i>My project: </i>
          My autoresearch project answered one question: Can daily GDELT 2.0
          news-sentiment signals can predict next-day price direction for the
          Magnificent-7 (M7) US technology stocks? After conducting feature
          engineering, ablation testing, failure analysis, and stability checks,
          I ultimately produced a reproducible negative result.
        </p>
        <p className='paragraph'>
          <i>Process: </i>
          Intuitively, it would make sense that news sentiment should help
          predict stock price direction — after all, it reports on the market,
          both shaping and recording its direction. But whether this holds
          empirically at modest data scales — using sentiment scoring and data
          aggregation — is less well established.
        </p>
        <p className='paragraph'>
          This project tests the claim directly on the Magnificent-7 (M7) stocks
          (AAPL, MSFT, GOOGL, AMZN, NVDA, META, TSLA) over Jan 2025 - Apr 2026,
          using GDELT 2.0 GKG tone features joined to daily OHLCV data. The work
          is structured as an autoresearch framework: a single editable file
          (model. py) is iterated against a frozen evaluation pipeline with a
          locked time-based split. Macro F1 is the primary metric. KEEP/DISCARD
          rules are pre-specified. And the agent never sees the test set.
        </p>

        <h2>Week 1: Ideation and Data Exploration</h2>

        <p className='paragraph'>
          • Conduct literature review and determine the research question —
          "GDELT Global Knowledge Graph predict the next-day price direction of
          Magnificent 7 tech stocks (AAPL, MSFT, GOOGL, AMZN, NVDA, META,
          TSLA)?"
        </p>
        <p className='paragraph'>
          • Identify relevant price data variables from{' '}
          <a
            href='https://ranaroussi.github.io/yfinance/reference/index.html'
            target='_blank'>
            yfinance
          </a>{' '}
          and write Python query to pull and save data as CSV. Identify relevant
          news sentiment variables from{' '}
          <a href='https://gdeltproject.org/' target='_blank'>
            GDELT
          </a>{' '}
          and use Google BigQuery to write a SQL query to pull and save data as
          CSV.
        </p>

        <h2>Week 2: Data Acquisition and Baseline Experiments</h2>

        <p className='paragraph'>
          • Create a custom dataset through joining yfinance and news sentiment
          data. Engineer all additional necessary features (ex. secondary
          targets like close t-2, and direction t-3; t-1, t-2, t-3 tone lags;
          rolling 5-day tone average, rolling 5-day daily realized volatility,
          earnings-week flag). Compute the target variable: next day price
          direction (this is a binary classification problem: 1 if next-day
          close is greater than today's close, 0 otherwise).
        </p>
        <p className='paragraph'>
          • Conduct an exploratory data analysis. Check shape, date range, row
          count per ticker, class balance, and missing values. Sanity check news
          sentiment response to events known to have affected particular stocks
          during certian times (ex. checking for negative/mixed sentiment in
          NVDA around time of DeepSeek-R1's release.)
        </p>
        <p className='paragraph'>
          • Set up and run the baseline — logistic regression. Create the split:
          train on Jan–Dec 2025, validation on the first half of Q1 2026, test
          on the second half of Q1 2026. (Lock test set so it can't be seen,
          especially not by the agent, until during final_eval.py.) Record the
          results (macro F1, accuracy, recall, run time) in results.tsv. The
          baseline is 48.81% macro F1, 50.95% accuracy, 80.65% recall.
        </p>
        <p className='paragraph'>
          • The target is slightly imbalanced — 51.5% up days, 48.5% down. Macro
          F1 averages the per-class F1 scores (harmonic mean of precision and
          recall) with equal weight, so poor performance or complete neglect of
          any class directly lowers the overall score, regardless of that
          class's frequency in the dataset. The null baseline (always predict
          majority) gets macro F1 = 0.307, not 0.515, which is a much more
          honest floor that forces the model to actually learn both directions
          to score well. (Throughout the process, I also did track accuracy and
          recall as additional metrics, but used Macro F1 to determine.)
        </p>

        <h2>Week 3: Agent Loop and Autoresearch Experiments</h2>

        <p className='paragraph'>
          • Set up the agent loop. (See{' '}
          <a
            href='https://github.com/valerieychu/m7-news-sentiment'
            target='_blank'>
            this project's GitHub repo
          </a>{' '}
          for additional details.) Essentially, the agent (I used Claude) is
          given a set of instructions written in program.md. It's asked to
          modify only one thing at a time in model.py (ex. it can try different
          models, tune hyperparameters, etc.) Next, it runs run.py, which is a
          single experiment: build model from model.py, train, evaluate on
          validaton set, log result. If the new validation macro F1 performs at
          least 0.02 better, the agent keeps the change in model.py; if not,
          it's reverted to the previous version. Then the agent repeats this
          loop for a specified number of times. (I tried 8 initial iterations
          using autoresearch.)
        </p>
        <figure>
          <img
            style={{ maxWidth: '100%', margin: '1rem 0' }}
            src={autoresearchweek33}
            alt='A screenshot of Terminal after 8 initial runs using autoresearch'
          />
          <figcaption>
            A screenshot of Terminal after 8 initial iterations using
            autoresearch.
          </figcaption>
        </figure>
        <figure>
          <img
            style={{ maxWidth: '100%', margin: '1rem 0' }}
            src={autoresearchweek32}
            alt='A graph'
          />
          <figcaption>
            Validation accuracy and validation macro F1 across 8 initial
            iterations using autoresearch. Blue = baseline, Green =
            keep/best-so-far, Red = discard, Gray dashes = chance reference
            (0.5).
          </figcaption>
        </figure>
        <p className='paragraph'>
          • Note: An interesting inconsistency to consider here in the graph
          above is that of the keeps vs. discards: upon review, I realized that
          I only wrote the "keep only if macro F1 rises by at least 0.02" rule
          in program.md, not in run.py — which doesn't read results.tsv, so it
          can't remember the incumbent's score. This means the agent had to
          remember to pass discard, and sometimes it didn't, so there are a few
          extra green dots here that should have been red. Finding this result
          early on put an emphasis on maintaining the human-in-the-loop factor
          throughout this project.
        </p>
        <p className='paragraph'>
          • But overall, the agent did well running the models. It was actually
          a really smooth process, and worked as well as when I tried out the{' '}
          <a
            href='https://github.com/Than1you/demo-autoresearch'
            target='_blank'>
            TA's autoresearch demo
          </a>
          , which I based my autoresearch loop off of. The agent tried several
          models including LogisticRegression, L2 regularization, RandomForest,
          HistGradientBoosting, GradientBoostingClassifier, and ExtraTrees. It
          also played around with class_weight='balanced', several
          pre-processing tools, and hyperparameters. At this point in the
          project, the best performing model is ExtraTreesClassifier. I think
          this is likely because there was very little signal, so whereas random
          forest might have fit noise (it trains on a bootstrap samples, so at
          every split it searches for the best threshold on each candidate
          feature), extra trees was able to better avoid this by picking a
          random threshold for each candidate feature at each split.
        </p>

        <h2>Week 4: Controlled Experiments and Error Taxonomy</h2>

        <p className='paragraph'>
          • Ran controlled experiments — Everything in this week was manual (ie.
          no agent involved, to ensure no hallucinated results). Each experiment
          changes exactly one factor relative to the baseline logistic
          regression model. The split, feature set, random seed, and primary
          metric (validation macro F1) are held constant across all eight runs.
          Extra trees and random forest remain the best-performing models. Runs
          across all eight models closely mirrored their autoresearch
          counterparts in terms of how well they performed relatively to each
          other; no unexpected surprises in model performance.
        </p>
        <p className='paragraph'>
          • Compared per-ticker performance across best model (extra trees) to
          determine the variation, per company, in news sentiment's ability to
          predict its next day stock price direction. TSLA macro F1 (0.375) is
          well below random chance, while META's is at 0.612. The ~0.23-point
          spread between best and worst ticker far exceeds the 0.02 noise floor
          and is the clearest signal in this analysis: TSLA's per-day dynamics
          are not well represented by a global model. Meanwhile, META, GOOGL,
          AMZN, and MSFT each clear 0.58. (See image below.)
        </p>
        <figure>
          <img
            style={{ maxWidth: '100%', margin: '1rem 0' }}
            src={autoresearchweek42}
            alt='A table showing per-ticker performance upon the best performing model'
          />
          <figcaption>
            Per-ticker performance upon the best performing model (extra trees)
            shows that the extent to which news sentiment can predict next day
            stock price direction varies by company.
          </figcaption>
        </figure>
        <p className='paragraph'>• Conducted error taxonomy:</p>
        <p className='paragraph' style={{ textIndent: '2em' }}>
          • TSLA-specific errors are consistent with ticker heterogeneity. They
          account for 19.8% of all errors. This makes sense. Due to politics and
          Elon Musk’s association with the Trump Administration in early 2025,
          TSLA’s stock prices were wildly unpredictable. And since all other M7
          tech stocks succeeded 0.554 macro F1, with four of them beating 58%
          macro F1, it's quite promising that whether news sentiment can predict
          next day stock price direction seems to be quite closely tied to the
          company.
        </p>
        <p className='paragraph' style={{ textIndent: '2em' }}>
          • Looking at earnings weeks (the 15th-30th during the months of Jan,
          Apr, Jul, Oct) showed that earnings days carry large reactive price
          moves that the sentiment-only feature set cannot anticipate. They
          account for 30.8% of all errors.
        </p>
        <p className='paragraph' style={{ textIndent: '2em' }}>
          • There were 0 errors where the model was confidently wrong, likely
          because extra trees with class-balanced weights rarely produces
          predictions above 0.60 confidence; its calibration is conservative.
          Instead, it seems like using a class-balanced ensemble has decreased
          the number of confidently wrong errors to 0, while increasing the
          number of errors when the model was unsure (had a predicted
          probability between 0.45 and 0.60) to 33. They account for 36.3% of
          all errors.
        </p>
        <p className='paragraph'>
          • Investigated one-hot encoding — One-hot encoding moved up the
          baseline F1 from 0.488059 to 0.5067, probably because it gave the
          LogisticRegression seven more variables to work with (the stock
          tickers). However, one-hot encoding dropped the best performing models
          from 0.572442 to 0.5445. This makes sense since tree models like
          ExtraTrees work by implementing a meta estimator that fits a number of
          randomized decision trees (a.k.a. extra-trees) on various sub-samples
          of the dataset and uses averaging to improve the predictive accuracy
          and control over-fitting. Choosing the best split means the trees have
          to start considering ticker identity instead of global sentiment
          patterns that apply to all stocks, so then there was overfitting since
          the trees started building hyper-specific rules for each ticker that
          worked in the training data but failed in the validation data.
        </p>

        <h2>Week 5: Feature Importance Analysis</h2>

        <p className='paragraph'>
          • Previously, we used all news sentiment variables, essentially, a
          gauge of whether the coverage generally positive or negative in a
          given day. To assess whether any specific sentiment dimension
          outperforms overall tone as a predictor, I ran both built-in (mean
          decrease impurity) and permutation importance analyses on the
          best-performing model, extra trees, using the locked train/val split.
          The results confirm the goal: multiple sentiment dimensions are more
          predictive than overall tone alone.
        </p>
        <p className='paragraph'>
          • tone_positive_weighted (the weighted share of positively-framed
          coverage) had a high importance score. This means that the averaging
          of sentiment matters less than how much influential coverage is
          explicitly positive. Without this variable, F1 score drops a lot more
          than if we drop any other variable. It scored 42% higher than the
          overall-tone baseline on MDI importance and 3.9× higher on permutation
          importance — the only feature to beat the benchmark on both methods.
          Tone polarity (net positive-minus-negative tilt,
          tone_polarity_weighted) is a close second, also clearing the baseline
          on both metrics.
        </p>
        <p className='paragraph'>
          • polarity_lag1/2/3 were among the strongest sentiment predictors by
          MDI (mean decrease impurity), scoring roughly 2× the overall-tone
          baseline. This means that sentiment persistence matters more than
          single-day sentiment snapshots. It’s about the trajectory, which these
          variables capture. In other words, the persistence of directional
          sentiment over several days carries signal that a single-day average
          tone misses entirely, so the market responds more to the asymmetry
          between positive and negative coverage than to raw average sentiment.
          A day dominated by bullish-framed articles is a meaningfully different
          signal from a day that is merely "not negative" — a distinction the
          baseline logistic regression model, which treated overall tone as its
          primary input, could not capture.
        </p>
        <p className='paragraph'>
          • Essentially, looking at how news sentiment concentrates (ex.
          positively or negatively) and evolves over time is substantially more
          informative than simply measuring whether coverage was positive or
          negative on a given day. (See figures below.)
        </p>
        <figure>
          <img
            style={{ maxWidth: '100%', margin: '1rem 0' }}
            src={autoresearchweek51}
            alt='A data visualization showing feature importance analysis.'
          />
          <figcaption>
            Feature importance analysis aligns with the findings of week 4:
            earnings weeks carry large reactive price moves that the
            sentiment-only feature set cannot anticipate well. They account for
            30.8% of all errors. earnings_week completely dominates both the MDI
            and permutation charts. This shows that structural calendar effects,
            such as companies reporting their quarterly earnings, exert a
            massive, fundamental pull on stock direction that dwarfs regular
            daily news cycles.
          </figcaption>
        </figure>

        <figure>
          <img
            style={{ maxWidth: '100%', margin: '1rem 0' }}
            src={autoresearchweek52}
            alt='A data visualization showing sentiment importance analysis.'
          />
          <figcaption>
            Sentiment importance analysis yields several interesting findings.
            tone_positive_weighted is the highest-ranked sentiment variable in
            the sentiment dimension bucket, which suggests that the market
            responds far more intensely to the active framing of positive
            coverage (the word-count weighted average of specifically positive
            or negative words found in the text) than it does to a simple
            average tone value. (ex. A day explicitly packed with bullish
            framing delivers a much crisper prediction signal than a day that is
            merely "not negative.”) Also, MDI ranks polarity_lag1/2/3 highly,
            but permutation importance shows they contribute little to
            validation macro F1 — suggesting the model is splitting on them a
            lot but aren’t using them as a real signal. The strongest same-day
            sentiment features (tone_positive_weighted, tone_polarity_weighted)
            beat their multi-day lagged counterparts, suggesting fresh sentiment
            dominates persistence in this validation set.
          </figcaption>
        </figure>

        <h2>Week 6: Ablations and Efficiency vs. Effectiveness </h2>

        <p className='paragraph'>
          • Ran a battery of ablation experiments — Each ablation slices columns
          out of the feature matrix and records relevant metrics. The structure
          mirrors run.py. In order, these are the relevant findings (the last
          two being arguably the most notable):
        </p>
        <p className='paragraph' style={{ textIndent: '2em' }}>
          • earnings_week is confirmed as the single most important feature.
          Removing it drops F1 by from 0.5724 to 0.5110 — the largest
          single-feature deletion impact and well above the noise floor. This
          corroborates the permutation-importance plot, where earnings_week had
          a permutation score roughly 7× any other feature.
        </p>
        <p className='paragraph' style={{ textIndent: '2em' }}>
          • The gdelt_missing indicator is useless on validation — Dropping it
          pushes F1 back up to 0.572, which matches the original macro F1. This
          makes sense since the the validation window (January to February 2026)
          contains zero missing rows, so the indicator is constant within val
          and permuting it has no effect.
        </p>
        <p className='paragraph' style={{ textIndent: '2em' }}>
          • Polarity lags contribute marginally and are MDI artifacts — Removing
          all three polarity_lag features drops F1 by only 0.016 (within noise),
          despite MDI ranking them in the top 5. This could be a MDI bias toward
          high-cardinality continuous features: trees split on them often (high
          MDI) but those splits do not move val predictions (low permutation).
        </p>
        <p className='paragraph' style={{ textIndent: '2em' }}>
          • Sentiment alone cannot beat random — The sentiment-only model (no
          price, no earnings_week, 25 features) achieves validation macro F1 =
          0.5164 — statistically indistinguishable from the 0.500
          random-baseline. News sentiment in isolation does not predict next-day
          M7 direction at this scale.
        </p>
        <p className='paragraph' style={{ textIndent: '2em' }}>
          • Price-only beats every sentiment-inclusive variant — Removing all 24
          sentiment columns leaves 9 price + earnings features and achieves F1 =
          0.5798 — the highest F1 of any model variant logged in this project.
          It beats the cleaned all-features model by 0.007316. The
          interpretation is unambiguous: at our dataset scale, news sentiment
          features add zero net predictive value over a simple price +
          earnings-week baseline.
        </p>

        <figure>
          <img
            style={{ maxWidth: '100%', margin: '1rem 0' }}
            src={autoresearchweek6}
            alt='A data visualization showing efficiency vs. effectiveness experiments.'
          />
          <figcaption>
            Each point is one logged experiment from results.tsv (n=21). The
            x-axis is training+predict runtime in seconds (log scale); the
            y-axis is validation macro F1. Color codes the keep/discard/baseline
            status from the experiment log. The dashed line marks the
            random-baseline F1 = 0.5.
          </figcaption>
        </figure>

        <p className='paragraph' style={{ textIndent: '2em' }}>
          • Three things are visible. First, the macro F1 band across all 21
          experiments is narrow (0.49–0.58, a span of 0.09), which is consistent
          with a project operating close to the noise floor of its evaluation.
          Second, PRICE-only ablation (upper-right) is among the fastest
          tree-based variants AND has the highest F1, beating models with 3× the
          features. This is the strongest efficiency-vs-effectiveness of all the
          experiments ran. Third, the cluster of logistic-regression experiments
          at ~0.01s / F1 ≈ 0.51 illustrates the floor for "fast but
          uninformative" models; tree-based experiments cluster ~20× slower at
          F1 ≈ 0.55, paying compute for modest lift.
        </p>

        <h2>Week 7: Stability Checks and Calibrated Model </h2>

        <p className='paragraph'>
          • Conducted odel family comparison and tuned the top three models —
          After tuning, ExtraTrees ('max_depth': 8, 'max_features': 'sqrt',
          'min_samples_leaf': 5, 'n_estimators': 200) reached a validation macro
          F1 of 0.5862 and a cross-validated score of 0.5115. A tuned KNN came
          in second, with a validation macro F1 of 0.5714 and a cross-validated
          score of 0.5102. A tuned RandomForest came in third, with a validation
          macro F1 of 0.5238 and a cross-validated score of 0.5096.
        </p>

        <p className='paragraph'>
          • Conducted stability checks — Across 10 seeds, the current model
          averaged 0.559 ± 0.006. It performed better than the tuned model's
          0.556 ± 0.013, so the tuned model was discarded. However, the
          price-only model performed better, at 0.579 ± 0.006.
        </p>

        <p className='paragraph'>
          • Calibrating the probabilities made things much worse, with isotonic at
          0.429 and sigmoid at 0.345. It seems to undo class-weighting.
        </p>

        <h2>Week 8: Run on Test Set and Presentation </h2>

        <p className='paragraph'>
          • See the three buttons at the very bottom of this page to view this
          project, read the final report, or watch my final presentation.
        </p>

        <h1>Discussion </h1>

        <p className='paragraph'>
          • Why Macro F1 — The target is slightly imbalanced — 51.5% up days,
          48.5% down. A model that always predicts "Up" gets 51.5% accuracy and
          looks fine. Macro F1 averages the per-class F1 scores with equal
          weight, so poor performance or complete neglect of any class directly
          lowers the overall score, regardless of that class's frequency in the
          dataset. The null baseline (always predict majority) a much more
          honest floor that forces the model to actually learn both directions
          to score well.
        </p>
        <p className='paragraph'>
          • Why ExtraTrees won — ExtraTrees differs from RandomForest in one key
          way: instead of finding the optimal split threshold at each node, it
          picks thresholds randomly. That extra randomization reduces variance
          more aggressively. On this dataset — 33 features, high noise —
          variance was the main enemy. ExtraTrees achieved mean F1 = 0.563 ±
          0.002 across seeds. RandomForest got 0.532 ± 0.019: lower mean and
          nearly 10× more variance. The boosting methods (HistGBT, LightGBM,
          XGBoost) all clustered around 0.52 — they sequentially correct
          training errors, which on a noisy small dataset means they learn the
          noise. ExtraTrees' aggressive randomization was the right inductive
          bias for this problem.
        </p>
        <p className='paragraph'>
          • Why the Collapse at Test — Two structural limits, one fundamental.
          First, a single locked validation window cannot detect regime
          non-stationarity. The val period (Jan–Feb 2026) and test period
          (Feb–Apr 2026) had different up-rate distributions — test skewed
          heavily bullish across most tickers — but the loop had no mechanism to
          see that during search. Rolling-window CV would have surfaced it.
          Second, the 210-row val set sets a noise floor of ~0.02 F1. The entire
          21-experiment trajectory spanned only 0.09 F1. The loop was operating
          near the resolution limit of its own measurement instrument the whole
          time. The window it saw was not representative of the window it
          couldn't see at test.
        </p>
        <p className='paragraph'>
          • What I Would Do Differently — The topic we were given for this
          capstone project was autoresearch, and it was what I focused on. As a
          result, I only tried several supervised, classification models. I
          believe non-supervised models such as PCA would likely fare much
          better. I also think deep learning models probably have a lot more
          potential in more accurately dealing with a time series forecasting
          project such as this one. I think it would be cool to try something
          like an LSTM or GRU next.
        </p>

        <h2>Additional Notes</h2>
        <p className='paragraph'>
          • GDELT had an outage from June 16 to July 1, 2025. I implemented
          three fixes:
        </p>
        <p className='paragraph' style={{ textIndent: '2em' }}>
          • Change the imputation strategy in build_dataset.py from
          `df[sentiment_cols] = df[sentiment_cols].fillna(0)`, which previously
          treated the GDELT outage identically to GDELT having a real signal of
          zero. I did a forward-fill within each ticker before the zero-fill:
          `df[sentiment_cols] =
          df.groupby('ticker')[sentiment_cols].ffill(limit=3).fillna(0)`. A
          3-day forward-fill carries the last known sentiment across a short
          outage but doesn't propagate stale signal indefinitely. For a
          10-trading-day gap like the one during the second half of July, a
          3-day limit still leaves most of the window as zero.
        </p>
        <p className='paragraph' style={{ textIndent: '2em' }}>
          • Add a missingness indicator feature, computed before imputation.
          Create a binary column, gdelt_missing, that's 1 whenever the day's
          article_count came from a row that had to be filled and 0 otherwise.
          Compute it before the fillna step to give the model an explicit handle
          on whether sentiment is real or imputed, instead of forcing it to
          infer that when the sentiment is exactly 0.0 across every column, that
          means that it's means missing. This results in the type of indicator
          function that tree-based models may work well with.
        </p>

        <button
          className='view-this-project'
          style={{ marginRight: '1rem' }}
          onClick={() =>
            window.open(
              'https://github.com/valerieychu/m7-news-sentiment',
              '_blank',
            )
          }>
          View this project
        </button>

        <button
          className='view-this-project'
          style={{ marginRight: '1rem' }}
          onClick={() =>
            window.open(
              'https://github.com/valerieychu/m7-news-sentiment/blob/main/paper/m7-news-sentiment.pdf',
              '_blank',
            )
          }>
          Read the final report
        </button>

        <button
          className='view-this-project'
          style={{ marginRight: '1rem' }}
          onClick={() =>
            window.open(
              'https://drive.google.com/file/d/1vS93gr7bV7uupr3k64tiIqowlWjJhLMS/view',
              '_blank',
            )
          }>
          Watch my final presentation
        </button>

        {/* <img
          style={{ maxWidth: '100%', margin: '1rem 0' }}
          src={m7newssentiment}
          alt='A presentation slide from this project'
        /> */}
      </div>
      <Footer />
    </>
  );
};

export default AutoresearchProject;
