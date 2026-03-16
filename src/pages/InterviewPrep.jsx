import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Trophy, HelpCircle, Lightbulb, ChevronDown, ChevronUp, Brain, Star, CheckCircle2 } from 'lucide-react';

const InterviewPrep = () => {
    const questions = [
        {
            id: 1,
            topic: 'Bias vs Variance',
            level: 'Beginner',
            question: "What is the 'Bias-Variance Tradeoff' in simple terms?",
            intuition: "Think of an archer. Bias is hitting the wrong spot consistently. Variance is being all over the place. You want to be centered and tight.",
            answer: "Bias is error from wrong assumptions (underfitting). Variance is error from sensitivity to small fluctuations in data (overfitting). As you make a model more complex, bias decreases but variance typically increases. The 'Tradeoff' is finding the sweet spot where total error is minimized."
        },
        {
            id: 2,
            topic: 'Overfitting',
            level: 'Beginner',
            question: "How do you 'stave off' overfitting in a Decision Tree?",
            intuition: "Stop the tree from growing too many leaves. If a leaf only has 1 person in it, that's not a rule—that's a biography!",
            answer: "1. Pruning (removing branches that provide little power). 2. Setting a 'Max Depth'. 3. Requiring a 'Minimum Samples per Leaf'. 4. Using Ensembles like Random Forest (which averages out the 'noise' of individual trees)."
        },
        {
            id: 3,
            topic: 'Regularization',
            level: 'Intermediate',
            question: "Why use Lasso over Ridge regression?",
            intuition: "Lasso is the 'Minimalist'. If a feature isn't pulling its weight, Lasso kicks it out (Zeroes it). Ridge is the 'Fair Parent'—it makes everyone smaller but keeps everyone around.",
            answer: "Use Lasso (L1) when you suspect only a few features are actually important, as it performs 'Feature Selection' by shrinking irrelevant coefficients to exactly zero. Use Ridge (L2) when you want to handle multicollinearity or when most features contribute slightly to the outcome."
        },
        {
            id: 4,
            topic: 'Evaluation',
            level: 'Beginner',
            question: "Why is 'Accuracy' a dangerous metric for imbalanced data?",
            intuition: "If 99% of people are healthy, a doctor who says 'Everyone is fine!' is 99% accurate but 0% useful.",
            answer: "In imbalanced datasets (e.g., fraud detection where 0.1% is fraud), a model can achieve high accuracy by just predicting the majority class every time. Instead, use Precision, Recall, or F1-Score to see how well the model actually catches the rare events."
        },
        {
            id: 5,
            topic: 'Validation',
            level: 'Intermediate',
            question: "What is K-Fold Cross Validation?",
            intuition: "Instead of one final exam, you take 5 mini-quizzes on different sections of the book. Your final grade is the average of all of them.",
            answer: "The data is split into K subsets (folds). The model is trained K times, each time using a different fold as the test set and the remaining K-1 folds as the training set. The results are averaged to provide a more robust estimate of model performance."
        },
        {
            id: 6,
            topic: 'Dimensionality',
            level: 'Advanced',
            question: "What is the 'Curse of Dimensionality'?",
            intuition: "Imagine looking for a needle in a straw. Now imagine looking for it in a giant field, then a whole planet. Adding dimensions makes data so sparse that 'closeness' loses its meaning.",
            answer: "As the number of features (dimensions) increases, the volume of the space grows exponentially, making the data points very far apart. This requires exponentially more data to maintain density, and many distance-based algorithms (like KNN) struggle to find meaningful patterns."
        },
        {
            id: 7,
            topic: 'Statistics',
            level: 'Intermediate',
            question: "What does a P-Value actually represent?",
            intuition: "You claim a coin is magic. I flip it 10 times and get 10 heads. The P-value is the probability that a *normal* coin would do that just by luck.",
            answer: "A P-value is the probability of obtaining test results at least as extreme as the results actually observed, under the assumption that the null hypothesis is correct. A low p-value (usually < 0.05) suggests that the observed effect is unlikely to be due to chance."
        },
        {
            id: 8,
            topic: 'Ensemble Learning',
            level: 'Intermediate',
            question: "Bagging vs. Boosting: What's the core difference?",
            intuition: "Bagging is a 'Democratic Vote' (parallel). Boosting is a 'Learning from Mistakes' sequence (serial).",
            answer: "Bagging (Bootstrap Aggregating) trains multiple models independently in parallel and averages them. Boosting trains models sequentially, where each new model focuses on the errors made by the previous ones."
        },
        {
            id: 10,
            topic: 'Data Pitfalls',
            level: 'Advanced',
            question: "What is Data Leakage and how do you spot it?",
            intuition: "Checking the answer key before taking the test. If your model gets 99.9% accuracy on the first try, you probably leaked the answer into the features.",
            answer: "Data leakage happens when information from outside the training dataset is used to create the model. Common causes include including the target variable in features, using future information for past predictions, or performing feature scaling/preprocessing on the entire dataset instead of just the training split."
        },
        {
            id: 11,
            topic: 'Baselines',
            level: 'Beginner',
            question: "What is the 'Baseline' and why start there?",
            intuition: "If a toddler can guess better than your AI, your AI isn't worth the compute. The baseline is the 'dumbest' useful guess.",
            answer: "A baseline is a simple model (like predicting the mean or the most frequent class) that serves as a point of comparison. It helps you understand if your complex model is actually providing value or if the problem is simpler than thought."
        },
        {
            id: 12,
            topic: 'Optimization',
            level: 'Intermediate',
            question: "How does Gradient Descent work in simple terms?",
            intuition: "You're a hiker on a mountain in thick fog. You can't see the bottom, but you can feel the slope with your feet. You take small steps in the steepest downward direction until you can't go down anymore.",
            answer: "Gradient Descent is an optimization algorithm used to minimize a loss function. It calculates the 'gradient' (the direction of steepest increase) and takes steps in the opposite direction (the 'negative gradient') to find the global (or local) minimum of the function. The size of these steps is determined by the 'Learning Rate'."
        },
        {
            id: 13,
            topic: 'Data Imbalance',
            level: 'Intermediate',
            question: "How do you handle a dataset where 99% of examples are 'Negative'?",
            intuition: "If you're looking for diamonds in a coal mine, you don't just count rocks. You focus your effort on identifying the rare glint. You might need to 'oversample' the diamonds to learn what they look like.",
            answer: "1. Use better metrics (Precision, Recall, F1, or PR-AUC) instead of Accuracy. 2. Resampling: SMOTE (Synthetic Minority Over-sampling Technique) to create new minority cases, or Under-sampling the majority. 3. Cost-Sensitive Learning: Penalize the model more for missing a minority class (e.g., scale the loss function weights)."
        },
        {
            id: 14,
            topic: 'Generative AI',
            level: 'Advanced',
            question: "What is the 'Self-Attention' mechanism in Transformers?",
            intuition: "When you read a sentence, your brain 'attends' to related words. In 'The bank of the river', you look at 'river' to know 'bank' isn't a financial building. Self-attention is the math that links these related words together.",
            answer: "Self-attention allows a model to weigh the importance of different parts of the input data relative to each other. For each word (query), it calculates a score against every other word (keys) and produces a weighted sum of their meanings (values). This allows for parallel processing and capturing long-distance dependencies better than RNNs."
        },
        {
            id: 15,
            topic: 'System Design',
            level: 'Advanced',
            question: "How would you design a real-time Fraud Detection system?",
            intuition: "It's like a high-speed airport security gate. Some checks are instant (Are you on a list?), while some happen in the background (Where did you travel last week?). You need a mix of fast 'Online' logic and deep 'Offline' historical analysis.",
            answer: "A robust ML system needs: 1. Feature Store (to serve user history in milliseconds). 2. Low-latency model serving layer (e.g., TensorFlow Serving or TorchServe). 3. Streaming pipeline (Kafka/Flink) for real-time feature engineering. 4. Feedback loop to catch 'Drift' as fraudsters change their tactics."
        },
        {
            id: 16,
            topic: 'Feature Engineering',
            level: 'Beginner',
            question: "One-Hot Encoding vs. Label Encoding: When to use which?",
            intuition: "Label Encoding is like a leaderboard (1st, 2nd, 3rd) where order matters. One-Hot is like a guest list—everyone has their own spot, and nobody is 'higher' than anyone else.",
            answer: "Use Label Encoding for ordinal data (e.g., Small, Medium, Large) where the numerical order has meaning. Use One-Hot Encoding for nominal data (e.g., Red, Blue, Green) where there is no inherent order. Be careful with One-Hot if you have thousands of categories, as it can cause the 'Curse of Dimensionality'."
        },
        {
            id: 17,
            topic: 'Deep Learning',
            level: 'Intermediate',
            question: "What is the 'Vanishing Gradient' problem?",
            intuition: "Imagine a game of telephone. By the time the message reaches the 50th person, it's just a faint whisper that nobody can understand. In deep networks, the learning signal gets smaller and smaller until the early layers stop learning.",
            answer: "As we backpropagate through many layers, we keep multiplying derivatives. If these derivatives are small (like in Sigmoid), the product eventually shrinks to zero. This means weights in the early layers don't update. Fixes include using ReLU activation, Batch Normalization, or Residual Connections (ResNets)."
        },
        {
            id: 18,
            topic: 'Clustering',
            level: 'Beginner',
            question: "What's the difference between K-Means and KNN?",
            intuition: "K-Means is 'Finding your cliques' (Unsupervised) before the party starts. KNN is 'Asking your neighbors what to wear' (Supervised) based on who is standing near you.",
            answer: "K-Means is an Unsupervised clustering algorithm that groups unlabeled data into K clusters. KNN (K-Nearest Neighbors) is a Supervised classification/regression algorithm that predicts a label for a new point by looking at the K closest existing data points."
        },
        {
            id: 19,
            topic: 'NLP',
            level: 'Intermediate',
            question: "What are Word Embeddings (like Word2Vec)?",
            intuition: "Instead of a giant dictionary, every word gets a 'GPS coordinate' in a high-dimensional space. Words like 'King' and 'Royal' will have coordinates very close to each other.",
            answer: "Word Embeddings represent words as dense vectors of real numbers. They capture semantic meaning such that similar words are mathematically closer in the vector space. This allows models to understand relationships like 'King - Man + Woman = Queen'."
        },
        {
            id: 20,
            topic: 'ML Ops',
            level: 'Advanced',
            question: "What is Data Drift and how do you monitor it?",
            intuition: "You trained your model on winter fashion trends, but now it's July. People are buying swimsuits, but your model is still recommending parkas. The world changed, but your model didn't.",
            answer: "Data Drift occurs when the statistical properties of the input data change over time, making a static model less accurate. You monitor it by comparing the distribution of incoming production data against the original training data using statistical tests like the Kolmogorov-Smirnov (K-S) test or Population Stability Index (PSI)."
        },
        {
            id: 21,
            topic: 'Evaluation',
            level: 'Intermediate',
            question: "ROC vs. Precision-Recall Curve: When to use which?",
            intuition: "If you're hunting for needles in a haystack, PR Curve measures your needle-finding skills. ROC Curve measures your whole field-searching skills and gets overly optimistic because of all the hay you correctly identify as hay.",
            answer: "Use ROC-AUC for balanced datasets because it evaluates true positive rate against false positive rate. However, for highly imbalanced datasets (e.g., rare diseases, fraud), the False Positive Rate stays artificially low because of the massive number of True Negatives. In those cases, use PR-AUC because it strictly evaluates the minority class performance (Precision and Recall)."
        },
        {
            id: 22,
            topic: 'Deep Learning',
            level: 'Intermediate',
            question: "What is 'Dropout' and why does it prevent overfitting?",
            intuition: "Imagine a company where only the boss makes decisions. Take the boss away, the company fails. Dropout randomly forces employees to take the day off, forcing everyone else to learn how to do the job independently. It prevents relying on just one 'star' neuron.",
            answer: "Dropout randomly zeroes out a fraction of neurons in a layer during training passes. This prevents co-adaptation (neurons relying excessively on the output of specific neighboring neurons). It effectively trains a large ensemble of thinned-out sub-networks, creating a much more robust, generalized final network."
        },
        {
            id: 23,
            topic: 'Data Preprocessing',
            level: 'Beginner',
            question: "How should you handle missing values (NaNs)?",
            intuition: "If someone leaves the 'Age' field blank, you could delete them entirely, guess they're the average age, or teach a mini-AI to predict their age based on their music taste.",
            answer: "1. Deletion: If only a few rows are missing. 2. Mean/Median/Mode Imputation: Simple but can distort variance. 3. Treat 'Missing' as a separate category (often highly predictive!). 4. Model Imputation: Use algorithms like KNN or Iterative Imputers to predict the missing values based on other features."
        },
        {
            id: 24,
            topic: 'Deep Learning',
            level: 'Advanced',
            question: "What does Batch Normalization actually do mathematically?",
            intuition: "Imagine a teacher scaling test grades so the class average is always a 'B' and tests aren't impossibly hard or ridiculously easy. It keeps the numbers stable so the network doesn't have extreme swings in learning.",
            answer: "Batch Norm normalizes the outputs of a previous layer by subtracting the batch mean and dividing by the batch standard deviation. It then applies learned scale (gamma) and shift (beta) parameters. This stabilizes the internal covariate shift, allows for much higher learning rates, and reduces the network's sensitivity to weight initialization."
        },
        {
            id: 25,
            topic: 'Tree Methods',
            level: 'Advanced',
            question: "How does XGBoost handle missing data under the hood?",
            intuition: "Normally missing data breaks an algorithm. XGBoost basically builds a 'Lost and Found'. At every split, it sends all missing values down the Left path and scores it, then sends them Right and scores it. It memorizes which path was better.",
            answer: "XGBoost automatically learns a 'Default Direction' for missing values at each node. During training, it calculates the Information Gain by assigning all instances with missing values first entirely to the left child, and then entirely to the right child. It memorizes the direction that gave the highest gain and uses it during prediction."
        }
    ];

    const [expanded, setExpanded] = useState(null);

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto', padding: '40px 20px' }}>
            <div style={{ textAlign: 'center', marginBottom: '50px' }}>
                <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '12px',
                    padding: '8px 24px',
                    background: 'rgba(99, 102, 241, 0.1)',
                    borderRadius: '30px',
                    border: '1px solid var(--accent-primary)',
                    marginBottom: '20px'
                }}>
                    <Trophy size={18} color="var(--accent-primary)" />
                    <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--accent-primary)', textTransform: 'uppercase', letterSpacing: '1px' }}>Interview Mastery</span>
                </div>
                <h1 style={{ fontFamily: 'Outfit', fontSize: '36px', marginBottom: '16px' }}>Ready for the Big Leagues?</h1>
                <p style={{ color: 'var(--text-dim)', fontSize: '16px' }}>Master the intuition behind the most common ML interview questions.</p>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {questions.map((q) => (
                    <div
                        key={q.id}
                        className="glass-card"
                        style={{
                            padding: '0',
                            overflow: 'hidden',
                            border: expanded === q.id ? '1px solid var(--accent-primary)' : '1px solid var(--border-glass)',
                            transition: 'all 0.3s ease'
                        }}
                    >
                        <div
                            onClick={() => setExpanded(expanded === q.id ? null : q.id)}
                            style={{
                                padding: '24px 30px',
                                cursor: 'pointer',
                                display: 'flex',
                                justifyContent: 'space-between',
                                alignItems: 'center',
                                background: expanded === q.id ? 'rgba(255,255,255,0.02)' : 'transparent'
                            }}
                        >
                            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                                <div style={{
                                    width: '40px',
                                    height: '40px',
                                    borderRadius: '10px',
                                    background: 'var(--bg-primary)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    color: 'var(--accent-secondary)'
                                }}>
                                    <HelpCircle size={20} />
                                </div>
                                <div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                                        <div style={{ fontSize: '11px', color: 'var(--accent-secondary)', fontWeight: 'bold', textTransform: 'uppercase' }}>{q.topic}</div>
                                        <div style={{
                                            fontSize: '9px',
                                            padding: '2px 8px',
                                            borderRadius: '10px',
                                            background: q.level === 'Beginner' ? 'rgba(16,185,129,0.1)' : q.level === 'Intermediate' ? 'rgba(245,158,11,0.1)' : 'rgba(239,68,68,0.1)',
                                            color: q.level === 'Beginner' ? '#10b981' : q.level === 'Intermediate' ? '#f59e0b' : '#ef4444',
                                            fontWeight: 'bold',
                                            textTransform: 'uppercase'
                                        }}>
                                            {q.level}
                                        </div>
                                    </div>
                                    <h3 style={{ fontSize: '18px', margin: 0, color: 'var(--text-primary)' }}>{q.question}</h3>
                                </div>
                            </div>
                            {expanded === q.id ? <ChevronUp size={20} color="var(--text-dim)" /> : <ChevronDown size={20} color="var(--text-dim)" />}
                        </div>

                        <AnimatePresence>
                            {expanded === q.id && (
                                <motion.div
                                    initial={{ height: 0, opacity: 0 }}
                                    animate={{ height: 'auto', opacity: 1 }}
                                    exit={{ height: 0, opacity: 0 }}
                                    style={{ borderTop: '1px solid var(--border-glass)' }}
                                >
                                    <div style={{ padding: '30px' }}>
                                        <div style={{
                                            background: 'rgba(245, 158, 11, 0.05)',
                                            border: '1px dashed rgba(245, 158, 11, 0.3)',
                                            padding: '20px',
                                            borderRadius: '12px',
                                            marginBottom: '24px',
                                            display: 'flex',
                                            gap: '16px'
                                        }}>
                                            <div style={{ color: 'var(--accent-warning)', paddingTop: '4px' }}><Lightbulb size={20} /></div>
                                            <div>
                                                <div style={{ fontSize: '13px', fontWeight: 'bold', color: 'var(--accent-warning)', marginBottom: '4px' }}>Intuition Helper</div>
                                                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', margin: 0, lineHeight: '1.5' }}>{q.intuition}</p>
                                            </div>
                                        </div>

                                        <div style={{ display: 'flex', gap: '16px' }}>
                                            <div style={{ color: 'var(--accent-primary)', paddingTop: '4px' }}><CheckCircle2 size={20} /></div>
                                            <div>
                                                <div style={{ fontSize: '13px', fontWeight: 'bold', color: 'var(--accent-primary)', marginBottom: '8px' }}>The Technical Answer</div>
                                                <p style={{ fontSize: '15px', color: 'var(--text-primary)', lineHeight: '1.6', margin: 0 }}>{q.answer}</p>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>
                ))}
            </div>

            <div style={{ marginTop: '60px', padding: '40px', textAlign: 'center' }}>
                <Brain size={48} color="var(--accent-primary)" style={{ opacity: 0.2, marginBottom: '20px' }} />
                <h3 style={{ color: 'var(--text-dim)', fontSize: '18px' }}>Keep practicing, candidate!</h3>
                <p style={{ color: 'var(--text-dim)', fontSize: '14px' }}>The best engineers don't just know the code—they know the "Why".</p>
            </div>
        </div>
    );
};

export default InterviewPrep;
