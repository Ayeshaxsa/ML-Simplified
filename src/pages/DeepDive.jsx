import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
    BookOpen,
    ChevronRight,
    Target,
    Zap,
    Calculator,
    TrendingUp,
    ShieldAlert,
    History,
    Network,
    Shuffle,
    Layers,
    Boxes,
    BarChart3
} from 'lucide-react';
import Formula from '../components/math/Formula';

const DeepDiveDoc = ({ title, icon: Icon, children, color = "var(--accent-primary)" }) => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    return (
        <div style={{
            maxWidth: '900px',
            margin: '0 auto',
            padding: '80px 40px',
            color: 'var(--text-primary)',
            fontFamily: 'Inter, system-ui, sans-serif'
        }}>
            <div style={{ marginBottom: '40px' }}>
                <button
                    onClick={() => {
                        window.close();
                        if (!window.closed) {
                            window.history.back();
                        }
                    }}
                    style={{
                        padding: '10px 20px',
                        background: 'rgba(255,255,255,0.05)',
                        border: '1px solid var(--border-glass)',
                        color: 'var(--text-secondary)',
                        borderRadius: '8px',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px',
                        fontSize: '14px',
                        transition: 'all 0.2s'
                    }}
                    className="glass-card hover-glow"
                >
                    <ChevronRight style={{ transform: 'rotate(180deg)' }} size={16} /> Back to Visualization
                </button>
            </div>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                style={{ marginBottom: '60px' }}
            >
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '16px',
                    marginBottom: '24px',
                    color: color
                }}>
                    <Icon size={40} />
                    <h1 style={{
                        fontSize: '48px',
                        fontFamily: 'Outfit',
                        margin: 0,
                        background: `linear-gradient(to right, ${color}, #fff)`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent'
                    }}>
                        {title}
                    </h1>
                </div>
                <div style={{
                    height: '4px',
                    width: '100px',
                    background: color,
                    borderRadius: '2px'
                }} />
            </motion.div>

            {children}
        </div>
    );
};

const Section = ({ title, icon: Icon, children, color = "var(--accent-primary)" }) => (
    <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        style={{ marginBottom: '80px' }}
    >
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
            <div style={{
                background: `rgba(${color === 'var(--accent-primary)' ? '99, 102, 241' : '16, 185, 129'}, 0.1)`,
                padding: '10px',
                borderRadius: '12px',
                color: color
            }}>
                {Icon && <Icon size={24} />}
            </div>
            <h2 style={{ fontSize: '28px', fontFamily: 'Outfit', margin: 0 }}>{title}</h2>
        </div>
        <div style={{ fontSize: '18px', lineHeight: '1.8', color: 'var(--text-secondary)' }}>
            {children}
        </div>
    </motion.section>
);

const InfoCard = ({ title, children, color = "var(--accent-primary)" }) => (
    <div className="glass-card" style={{
        padding: '32px',
        marginBottom: '32px',
        borderLeft: `4px solid ${color}`,
        background: 'rgba(255,255,255,0.02)'
    }}>
        {title && <h3 style={{ fontSize: '20px', marginBottom: '16px', color: color }}>{title}</h3>}
        <div style={{ fontSize: '16px', lineHeight: '1.6' }}>
            {children}
        </div>
    </div>
);

const MathBlock = ({ math, label }) => (
    <div style={{
        margin: '40px 0',
        padding: '40px',
        background: 'rgba(0,0,0,0.3)',
        borderRadius: '20px',
        border: '1px solid var(--border-glass)',
        textAlign: 'center'
    }}>
        {label && <div style={{ fontSize: '13px', color: 'var(--text-dim)', marginBottom: '20px', textTransform: 'uppercase', letterSpacing: '1px' }}>{label}</div>}
        <Formula math={math} block style={{ fontSize: '1.5em' }} />
    </div>
);

// Specific Page Components
export const LinearRegressionDeepDive = () => (
    <DeepDiveDoc title="Linear Regression" icon={TrendingUp}>
        <Section title="The 'What, Why, and How'" icon={BookOpen}>
            <InfoCard title="The Core Concept" color="var(--accent-primary)">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>What is it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>It is the "Hello World" of Machine Learning. It predicts a continuous number (like price, temperature, or age) by drawing a straight line through your data points.</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>Why use it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>When you want to understand the direct relationship between things (e.g., "Does studying 1 extra hour equal 10 extra points on the test?"). It is incredibly fast and easy to explain to non-technical people.</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>How does it work? (Real-World Example)</strong>
                        <p style={{ margin: '8px 0', color: 'var(--text-secondary)' }}>Imagine you are a real estate agent trying to price a house. </p>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-dim)' }}>
                            <li>You automatically know that bigger houses generally cost more.</li>
                            <li>You plot past house sales on a graph (Size vs Price) and draw a line straight through the middle of the cluster.</li>
                            <li>When a new house goes on the market, you just find its size on your graph, follow it up to your line, and that is your predicted price!</li>
                        </ul>
                    </div>
                </div>
            </InfoCard>
        </Section>

        <Section title="Step-by-Step Mathematical Intuition" icon={Calculator}>
            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 1: The Hypothesis (The Line)</h4>
                <p>We represent our prediction as a straight line equation.</p>
                <MathBlock math="\hat{y} = w x + b" label="The Hypothesis Equation" />
                <ul style={{ fontSize: '14px', color: 'var(--text-dim)', marginTop: '8px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li><strong>w (Weight/Slope):</strong> How steep the line is. (e.g., How much does price jump per extra square foot?)</li>
                    <li><strong>b (Bias/Intercept):</strong> Where the line starts on the Y-axis. (e.g., The base price of a 0 sqft plot of land).</li>
                </ul>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 2: Calculate the Error (Cost Function)</h4>
                <p>To find the <em>best</em> line, we need to mathematically define how <em>wrong</em> a line is. We use <strong>Mean Squared Error (MSE)</strong>.</p>
                <MathBlock math="J(w, b) = \frac{1}{2N} \sum_{i=1}^{N} (\hat{y}_i - y_i)^2" label="Mean Squared Error" />
                <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}><em>Why square it? It ensures negative and positive errors don't cancel out, and it heavily penalizes huge mistakes!</em></p>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--accent-warning)', marginBottom: '8px' }}>Step 3: Gradient Descent (Finding the Valley)</h4>
                <p>Imagine standing on a foggy mountain (the Cost Mountain). You want to reach the bottom (lowest error). You feel the slope with your feet and take a step downhill.</p>
                <MathBlock math="w = w - \alpha \frac{\partial J}{\partial w}" label="Weight Update Rule" />
                <MathBlock math="b = b - \alpha \frac{\partial J}{\partial b}" label="Bias Update Rule" />
                <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}><em>Here, α is the <strong>Learning Rate</strong> (the size of your steps). If α is too big, you overshoot the valley. If it's too small, it takes forever to get down!</em></p>
            </div>
        </Section>

        <Section title="Real-World Walkthrough (Mini Dataset)" icon={Layers} color="var(--accent-primary)">
            <p style={{ marginBottom: '16px' }}>Let's see Gradient Descent in action with a tiny 2-point dataset. We want to predict House Price (y) from Sqft (x).</p>
            
            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>The Mini Dataset</h4>
                <ul style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                    <li><strong>House 1:</strong> x = 1 (1000 sqft), y = 2 ($200k)</li>
                    <li><strong>House 2:</strong> x = 2 (2000 sqft), y = 4 ($400k)</li>
                </ul>
                <p style={{ fontSize: '14px', color: 'var(--text-dim)', marginTop: '8px' }}><em>Perfect line should be y = 2x. Let's see if the math finds it!</em></p>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Step 1: Random Guess & Error</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>We start with a random bad guess: <strong>w = 0, b = 0</strong>. (Predicts $0 for all houses!)</p>
                <ul style={{ fontSize: '14px', color: 'var(--text-dim)', paddingLeft: '20px' }}>
                    <li>House 1 Prediction: <code>0(1) + 0 = 0</code>. Error: <code>(0 - 2)² = 4</code></li>
                    <li>House 2 Prediction: <code>0(2) + 0 = 0</code>. Error: <code>(0 - 4)² = 16</code></li>
                    <li><strong>Total Mean Squared Error:</strong> <code>(4 + 16) / 2 = 10</code>. Very high error!</li>
                </ul>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Step 2: Calculate the Slope of the Error</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Gradient descent calculates how much the error changes if we tweak 'w'. The derivative formula for 'w' is <code>(Prediction - True) * x</code>.</p>
                <ul style={{ fontSize: '14px', color: 'var(--text-dim)', paddingLeft: '20px' }}>
                    <li>House 1: <code>(0 - 2) * 1 = -2</code></li>
                    <li>House 2: <code>(0 - 4) * 2 = -8</code></li>
                    <li><strong>Average Gradient for w:</strong> <code>(-2 + -8) / 2 = -5</code>. A negative slope means we should increase 'w'!</li>
                </ul>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Step 3: Update the Weight (Taking a Step)</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>We update 'w' using a Learning Rate (α = 0.1).</p>
                <MathBlock math="w_{new} = 0 - 0.1(-5) = 0.5" label="New Weight" />
                <p style={{ fontSize: '14px', color: 'var(--text-dim)', marginTop: '12px' }}><em>w moved from 0 to 0.5. It's getting closer to the perfect answer of 2! Repeating this process thousands of times finds the exact right line.</em></p>
            </div>
        </Section>
    </DeepDiveDoc>
);

export const LogisticRegressionDeepDive = () => (
    <DeepDiveDoc title="Logistic Regression" icon={Target} color="var(--accent-secondary)">
        <Section title="The 'What, Why, and How'" icon={BookOpen} color="var(--accent-secondary)">
            <InfoCard title="The Core Concept" color="var(--accent-secondary)">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>What is it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>Don't let the name fool you! It is a <strong>Classification</strong> algorithm. It categorizes data into buckets (Yes/No, Spam/Inbox, Disease/Healthy) by outputting a percentage probability.</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>Why use it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>When you need to make a binary (either/or) decision based on data, and you also want to know <em>how confident</em> the AI is (e.g., "There is an 85% chance this email is spam").</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>How does it work? (Real-World Example)</strong>
                        <p style={{ margin: '8px 0', color: 'var(--text-secondary)' }}>Imagine setting up a Spam Filter for your email.</p>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-dim)' }}>
                            <li>The filter measures red flags like "number of typos" or "contains the word FREE!".</li>
                            <li>It draws a boundary line. Everything on one side is Spam territory, the other side is Safe territory.</li>
                            <li>Instead of a hard Yes/No, it gives you a smooth probability. If it's deep in Spam territory, it's 99%. If it's right on the border, it is 50%.</li>
                        </ul>
                    </div>
                </div>
            </InfoCard>
        </Section>

        <Section title="Step-by-Step Mathematical Intuition" icon={Calculator} color="var(--accent-secondary)">
            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 1: The Linear Output (Logit)</h4>
                <p>First, we calculate a standard linear equation just like Linear Regression.</p>
                <MathBlock math="z = w_1 x_1 + w_2 x_2 + b" label="The Raw Score (Logit)" />
                <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}><em>The problem? z can be anywhere from negative infinity to positive infinity. We need probabilities between 0 and 1!</em></p>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 2: The Sigmoid Squasher</h4>
                <p>We pass \(z\) through the <strong>Sigmoid Function</strong>. This function acts like a trash compactor, squashing any number into a clean probability between 0 and 1.</p>
                <MathBlock math="\hat{y} = \sigma(z) = \frac{1}{1 + e^{-z}}" label="The Sigmoid Probability" />
                <ul style={{ fontSize: '14px', color: 'var(--text-dim)', marginTop: '8px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li>If \(z\) is huge (e.g., 100), \(\hat{y}\) approaches 1 (100% chance).</li>
                    <li>If \(z\) is zero, \(\hat{y}\) is exactly 0.5 (50% chance, complete uncertainty).</li>
                    <li>If \(z\) is very negative, \(\hat{y}\) approaches 0 (0% chance).</li>
                </ul>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--accent-warning)', marginBottom: '8px' }}>Step 3: Calculating Error (Log-Loss)</h4>
                <p>We cannot use Mean Squared Error here because the Sigmoid makes the "Cost Mountain" extremely bumpy (non-convex), so gradient descent gets stuck. Instead, we use <strong>Cross-Entropy Loss (Log-Loss)</strong>.</p>
                <MathBlock math="J = -\frac{1}{N} \sum_{i=1}^{N} \left[ y_i \log(\hat{y}_i) + (1-y_i) \log(1-\hat{y}_i) \right]" label="Log-Loss Formula" />
                <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}><em>Think of it as a harsh penalty system. If the true label is 1, and your model predicts 0.001 probability, the logarithm of 0.001 is a massive negative number, resulting in a HUGE penalty pointing the model back to the right path!</em></p>
            </div>
        </Section>
    </DeepDiveDoc>
);

export const KNNDeepDive = () => (
    <DeepDiveDoc title="k-Nearest Neighbors" icon={Network} color="var(--accent-warning)">
        <Section title="The 'What, Why, and How'" icon={BookOpen} color="var(--accent-warning)">
            <InfoCard title="The Core Concept" color="var(--accent-warning)">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>What is it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>An algorithm that predicts a data point's category or value by simply looking at its closest neighbors. It operates on the logic: "Birds of a feather flock together."</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>Why use it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>When the data is highly irregular and doesn't follow a neat mathematical line. KNN doesn't actually "learn" a math formula; it just memorizes the training data and acts like a lookup table.</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>How does it work? (Real-World Example)</strong>
                        <p style={{ margin: '8px 0', color: 'var(--text-secondary)' }}>Imagine you drop a pin on a map in a new city and want to know if it's an expensive neighborhood.</p>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-dim)' }}>
                            <li>You look at the 3 closest houses to your pin (Here, k = 3).</li>
                            <li>House 1 is $1M. House 2 is $1.2M. House 3 is $200k.</li>
                            <li><strong>Average them out:</strong> You guess the area is around $800k.</li>
                            <li><strong>Majority vote:</strong> 2 out of 3 houses are luxury, so you classify it as a luxury neighborhood!</li>
                        </ul>
                    </div>
                </div>
            </InfoCard>
        </Section>
        
        <Section title="Step-by-Step Mathematical Intuition" icon={Calculator} color="var(--accent-warning)">
            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 1: Calculate Distances</h4>
                <p>Given a new, unseen point x_new, we must calculate the mathematical distance to every single point in the training set.</p>
                <MathBlock math="d(p, q) = \sqrt{\sum_{i=1}^{n} (q_i - p_i)^2}" label="Euclidean Distance (Straight Line)" />
                <MathBlock math="d(p, q) = \sum_{i=1}^{n} |q_i - p_i|" label="Manhattan Distance (City Blocks)" />
                <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}><em>Choosing the right distance metric actually changes how the algorithm perceives the world!</em></p>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 2: Find the Top \(k\)</h4>
                <p>We sort all the calculated distances and pick the \(k\) smallest ones. These are our "Nearest Neighbors."</p>
                <p style={{ fontSize: '14px', color: 'var(--text-dim)', marginTop: '12px' }}><em>Why not just \(k=1\)? Because the closest point might be a weird anomaly or outlier recording error! We use larger \(k\) to smooth out the noise.</em></p>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--accent-warning)', marginBottom: '8px' }}>Step 3: Aggregate the Prediction</h4>
                
                <h5 style={{ color: 'var(--text-primary)', marginTop: '16px', marginBottom: '8px' }}>For Classification (Majority Vote)</h5>
                <MathBlock math="\hat{y} = \text{mode}\{ y_1, y_2, \dots, y_k \}" label="Classification" />
                
                <h5 style={{ color: 'var(--text-primary)', marginTop: '16px', marginBottom: '8px' }}>For Regression (Average)</h5>
                <MathBlock math="\hat{y} = \frac{1}{k} \sum_{i=1}^{k} y_i" label="Regression" />
            </div>
        </Section>

        <Section title="Real-World Walkthrough (Mini Dataset)" icon={Layers} color="var(--accent-warning)">
            <p style={{ marginBottom: '16px' }}>Let's see KNN in action. We want to predict if a new student will <strong>Pass (1)</strong> or <strong>Fail (0)</strong> based on Hours Studied (x1) and Classes Attended (x2).</p>
            
            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>The Database (Memory)</h4>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', color: 'var(--text-secondary)', fontSize: '14px' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <th style={{ padding: '8px' }}>Student</th>
                            <th style={{ padding: '8px' }}>Study (x1)</th>
                            <th style={{ padding: '8px' }}>Attend (x2)</th>
                            <th style={{ padding: '8px' }}>Result (y)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style={{ padding: '8px' }}>A</td><td style={{ padding: '8px' }}>2 hrs</td><td style={{ padding: '8px' }}>4 classes</td><td style={{ padding: '8px', color: 'var(--accent-danger)' }}>0 (Fail)</td></tr>
                        <tr><td style={{ padding: '8px' }}>B</td><td style={{ padding: '8px' }}>4 hrs</td><td style={{ padding: '8px' }}>6 classes</td><td style={{ padding: '8px', color: 'var(--accent-primary)' }}>1 (Pass)</td></tr>
                        <tr><td style={{ padding: '8px' }}>C</td><td style={{ padding: '8px' }}>5 hrs</td><td style={{ padding: '8px' }}>5 classes</td><td style={{ padding: '8px', color: 'var(--accent-primary)' }}>1 (Pass)</td></tr>
                    </tbody>
                </table>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Step 1: Calculate Distances</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>A new student, <strong>Student Neo</strong>, studies 3 hrs (x1) and attends 5 classes (x2). Let's calculate Euclidean distance to everyone.</p>
                <ul style={{ fontSize: '14px', color: 'var(--text-dim)', paddingLeft: '20px' }}>
                    <li><strong>Distance to A:</strong> <code>√((3-2)² + (5-4)²) = √(1 + 1) = 1.41</code></li>
                    <li><strong>Distance to B:</strong> <code>√((3-4)² + (5-6)²) = √(1 + 1) = 1.41</code></li>
                    <li><strong>Distance to C:</strong> <code>√((3-5)² + (5-5)²) = √(4 + 0) = 2.00</code></li>
                </ul>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Step 2: Vote! (k=2)</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)', marginBottom: '8px' }}>If we set k=2, we pick the 2 closest neighbors.</p>
                <ul style={{ fontSize: '14px', color: 'var(--text-dim)', paddingLeft: '20px', marginBottom: '12px' }}>
                    <li>Closest is <strong>A</strong> (Distance 1.41) - Voted: Fail (0)</li>
                    <li>Next is <strong>B</strong> (Distance 1.41) - Voted: Pass (1)</li>
                </ul>
                <p style={{ fontSize: '14px', color: 'var(--accent-warning)', margin: 0 }}><em>Uh oh, it's a 1-to-1 tie! This is why we usually pick an ODD number for k (like k=3) to act as a tie-breaker. If k=3, Student C (Pass) gets a vote, breaking the tie to a Final Prediction of Pass!</em></p>
            </div>
        </Section>
    </DeepDiveDoc>
);

export const DecisionTreeDeepDive = () => (
    <DeepDiveDoc title="Decision Trees" icon={Shuffle} color="var(--accent-secondary)">
        <Section title="The 'What, Why, and How'" icon={BookOpen} color="var(--accent-secondary)">
            <InfoCard title="The Core Concept" color="var(--accent-secondary)">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>What is it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>It mimics the human brain by asking a flowchart-like series of binary (Yes/No) questions to arrive at a conclusion.</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>Why use it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>It is the most interpretable algorithm in the world. If a bank denies your loan using a Decision Tree, they can tell you exactly <em>why</em> by just tracing the path ("Denied because Credit Score &lt; 600 AND Income &lt; 50k").</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>How does it work? (Real-World Example)</strong>
                        <p style={{ margin: '8px 0', color: 'var(--text-secondary)' }}>A doctor uses a mental decision tree to diagnose you:</p>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-dim)' }}>
                            <li><strong>Question 1:</strong> Do you have a fever? (Yes {'->'} Go to Q2. No {'->'} Go to Q3).</li>
                            <li><strong>Question 2:</strong> Do you have a cough?</li>
                            <li>Based on following the path of your Yes/No answers down the branches, you arrive at a "leaf" that says: The Flu.</li>
                        </ul>
                    </div>
                </div>
            </InfoCard>
        </Section>
        
        <Section title="Step-by-Step Mathematical Intuition" icon={Calculator} color="var(--accent-secondary)">
            <p style={{ marginBottom: '16px' }}>How does the algorithm automatically know which question to ask first? It uses math to find the question that most reduces "chaos".</p>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 1: Calculate Initial Entropy (Chaos)</h4>
                <p>Entropy measures the impurity or "messiness" of a dataset. If a bundle of emails is 50% Spam and 50% Ham, the entropy is maximum (1.0). If it's 100% Spam, the entropy is minimum (0.0).</p>
                <MathBlock math="H(S) = - \sum_{i=1}^{c} p_i \log_2(p_i)" label="Entropy Formula" />
                <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}><em>Where p_i is the percentage (probability) of class i in the set S.</em></p>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 2: Test a Split (Ask a Question)</h4>
                <p>The tree looks at a feature (e.g., "Contains the word 'FREE'"). It splits the data into two child groups based on the answer (Yes/No).</p>
                <p style={{ marginTop: '12px' }}>We then calculate the weighted average of the entropy of those two new child groups.</p>
                <MathBlock math="H(\text{Children}) = \frac{N_{\text{left}}}{N} H(S_{\text{left}}) + \frac{N_{\text{right}}}{N} H(S_{\text{right}})" label="Weighted Entropy of Children" />
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-warning)', marginBottom: '8px' }}>Step 3: Calculate Information Gain</h4>
                <p>Information Gain (IG) is simply the difference between the initial chaos and the chaos after the split. <strong>The tree picks the feature that yields the highest Information Gain!</strong></p>
                <MathBlock math="IG = H(S) - H(\text{Children})" label="Information Gain Formula" />
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 4: Recurse until Stopping Criterion</h4>
                <p>The algorithm repeats this process on the child nodes, growing branches until:</p>
                <ul style={{ fontSize: '14px', color: 'var(--text-dim)', marginTop: '8px', paddingLeft: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <li>The node is 100% pure (Entropy = 0).</li>
                    <li>We hit a maximum allowed depth limit (to avoid overfitting).</li>
                    <li>There aren't enough samples left to warrant another split.</li>
                </ul>
            </div>
        </Section>

        <Section title="Real-World Walkthrough (Mini Dataset)" icon={Layers} color="var(--accent-secondary)">
            <p style={{ marginBottom: '16px' }}>Let's see how Information Gain mathematically chooses the best question. We have 4 animals: 2 Dogs (D) and 2 Cats (C).</p>
            
            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Step 1: Calculate Initial Chaos</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>The group [D, D, C, C] is a 50/50 split. Chaos (Entropy) is at its absolute maximum.</p>
                <MathBlock math="H(Start) = - (0.5 \log_2 0.5) - (0.5 \log_2 0.5) = 1.0" label="Maximum Entropy" />
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Step 2: Test Question 1 ("Does it meow?")</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>If we ask "Does it meow?", the animals split perfectly.</p>
                <ul style={{ fontSize: '14px', color: 'var(--text-dim)', paddingLeft: '20px', marginBottom: '12px' }}>
                    <li><strong>Yes Branch [C, C]:</strong> 100% pure! Entropy = 0.0</li>
                    <li><strong>No Branch [D, D]:</strong> 100% pure! Entropy = 0.0</li>
                </ul>
                <p style={{ fontSize: '14px', color: 'var(--accent-primary)', margin: 0 }}><strong>Information Gain:</strong> 1.0 (Start) - 0.0 (Average of branches) = <strong>1.0 Gain. (Perfect!)</strong></p>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Step 3: Test Question 2 ("Is it brown?")</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Suppose we have 1 brown dog, 1 black dog, 1 brown cat, 1 black cat. Splitting by "Is it brown?":</p>
                <ul style={{ fontSize: '14px', color: 'var(--text-dim)', paddingLeft: '20px', marginBottom: '12px' }}>
                    <li><strong>Yes Branch [Brown Dog, Brown Cat]:</strong> Still 50/50. Entropy = 1.0</li>
                    <li><strong>No Branch [Black Dog, Black Cat]:</strong> Still 50/50. Entropy = 1.0</li>
                </ul>
                <p style={{ fontSize: '14px', color: 'var(--accent-danger)', margin: 0 }}><strong>Information Gain:</strong> 1.0 (Start) - 1.0 (Average) = <strong>0.0 Gain. (Terrible split!)</strong></p>
                <p style={{ fontSize: '14px', color: 'var(--text-dim)', marginTop: '12px' }}><em>The math automatically sees that Question 1 (Gain of 1.0) is vastly superior to Question 2 (Gain of 0.0), so it builds the tree using Question 1!</em></p>
            </div>
        </Section>
    </DeepDiveDoc>
);

export const RandomForestDeepDive = () => (
    <DeepDiveDoc title="Random Forest" icon={Boxes} color="var(--accent-primary)">
        <Section title="The 'What, Why, and How'" icon={BookOpen}>
            <InfoCard title="The Core Concept" color="var(--accent-primary)">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>What is it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>An ensemble algorithm that builds hundreds of diverse Decision Trees and averages their results together.</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>Why use it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>A single Decision Tree is very prone to "overfitting" (memorizing the noise instead of the signal). By utilizing the <strong>Wisdom of the Crowd</strong>, a Random Forest is incredibly robust, accurate, and resistant to errors.</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>How does it work? (Real-World Example)</strong>
                        <p style={{ margin: '8px 0', color: 'var(--text-secondary)' }}>Imagine you want to know if a new movie is good.</p>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-dim)' }}>
                            <li><strong>One Person (Decision Tree):</strong> You ask your best friend. But they hate rom-coms! Their advice is highly biased based on their personal quirks.</li>
                            <li><strong>The Crowd (Random Forest):</strong> You ask 100 random people independently. Person A only looks at the director, Person B focuses on the actors. By averaging all 100 diverse opinions, you get an incredibly accurate rating!</li>
                        </ul>
                    </div>
                </div>
            </InfoCard>
        </Section>
        
        <Section title="Step-by-Step Mathematical Intuition" icon={Calculator}>
            <p style={{ marginBottom: '16px' }}>How do we mathematically force the forest to be built from "diverse" opinions?</p>
            
            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 1: Bagging (Bootstrap Aggregating)</h4>
                <p>We don't want every tree to see the exact same data, otherwise they'd all make the exact same tree! We create a new dataset for each tree by randomly drawing samples from the original data <strong>with replacement</strong>.</p>
                <MathBlock math="D_b = \{ (x_1, y_1), (x_2, y_2), \dots, (x_N, y_N) \}_{\text{sampled from } D}" label="Bootstrapped Dataset for Tree b" />
                <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}><em>Note: Because we sample with replacement, about 33% of the data points are left out for a given tree. These are called "Out-Of-Bag" (OOB) samples and are great for testing!</em></p>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 2: Feature Randomness</h4>
                <p>If there's one incredibly strong feature (e.g., "Is it a dog?"), every single tree would pick that feature first. We prevent this by forcing each tree to only look at a random subset of features at each split!</p>
                <MathBlock math="m_{\text{try}} \approx \sqrt{p}" label="Typical Number of Features Checked (Classification)" />
                <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}><em>Where p is the total number of features. This forces trees to discover alternate, subtle patterns in the data!</em></p>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-warning)', marginBottom: '8px' }}>Step 3: Calculating Information Gain (Inside each Tree)</h4>
                <p>Inside each tree, we evaluate the randomly chosen features using Information Gain (or Gini Impurity). The tree searches for the split that reduces chaos the most.</p>
                <MathBlock math="IG = H(\text{Parent}) - \sum_{k} \frac{N_k}{N} H(\text{Child}_k)" label="Information Gain" />
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 4: The Final Vote (Aggregation)</h4>
                <p>When predicting a new data point, we feed it through all the trees. How we combine them depends on the task:</p>
                
                <h5 style={{ color: 'var(--text-primary)', marginTop: '16px', marginBottom: '8px' }}>For Classification (Majority Vote)</h5>
                <MathBlock math="\hat{y} = \text{mode}\{ h_1(x), h_2(x), \dots, h_B(x) \}" label="Classification Aggregate" />
                
                <h5 style={{ color: 'var(--text-primary)', marginTop: '16px', marginBottom: '8px' }}>For Regression (Average)</h5>
                <MathBlock math="\hat{y} = \frac{1}{B} \sum_{b=1}^{B} h_b(x)" label="Regression Aggregate" />
            </div>
        </Section>
    </DeepDiveDoc>
);

export const RidgeLassoDeepDive = () => (
    <DeepDiveDoc title="Ridge & Lasso" icon={BarChart3} color="var(--accent-warning)">
        <Section title="The 'What, Why, and How'" icon={BookOpen} color="var(--accent-warning)">
            <InfoCard title="The Core Concept" color="var(--accent-warning)">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>What is it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>These are "Regularization" techniques applied to Linear or Logistic regressions. They add a mathematical penalty to stop the AI's weights from getting too extreme.</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>Why use it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>To prevent <strong>Overfitting</strong>. When an AI tries too hard to connect every single dot perfectly, it creates a wild, squiggly line that works terribly in the real world. Ridge/Lasso act like a speed limit, forcing the line to stay smooth and general.</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>How does it work? (Real-World Example)</strong>
                        <p style={{ margin: '8px 0', color: 'var(--text-secondary)' }}>Imagine giving a student a highly complex test to study.</p>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-dim)' }}>
                            <li><strong>Normal Regression:</strong> The student memorizes the exact answers to the practice test, but fails the real exam because the questions changed slightly.</li>
                            <li><strong>Ridge/Lasso:</strong> You "penalize" the student for memorizing too many exact details. This forces them to learn the broad, general concepts instead, allowing them to pass the final exam!</li>
                        </ul>
                    </div>
                </div>
            </InfoCard>
        </Section>
        <Section title="Regularization: The Weight Penalty" icon={Calculator}>
            We add a "penalty" to the loss function that discourages the weights from getting too big.
            <MathBlock math="Loss = MSE + \text{Penalty}" />

            <InfoCard title="Ridge (L2) - The Shrinker" color="var(--accent-primary)">
                Adds a penalty equal to the **square** of the magnitude of coefficients.
                <MathBlock math="\lambda \sum w^2" />
                It makes weights smaller but never exactly zero. Great for handling multicollinearity.
            </InfoCard>

            <InfoCard title="Lasso (L1) - The Selector" color="var(--accent-warning)">
                Adds a penalty equal to the **absolute value** of the magnitude of coefficients.
                <MathBlock math="\lambda \sum |w|" />
                Lasso can force coefficients to **exactly zero**, effectively performing "Feature Selection" for you.
            </InfoCard>
        </Section>
    </DeepDiveDoc>
);

export const BoostingDeepDive = () => (
    <DeepDiveDoc title="Boosting (AdaBoost)" icon={Zap} color="var(--accent-secondary)">
        <Section title="The 'What, Why, and How'" icon={BookOpen} color="var(--accent-secondary)">
            <InfoCard title="The Core Concept" color="var(--accent-secondary)">
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>What is it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>A sequential ensemble technique. It builds hundreds of very simple, weak AI models one by one, where each new model tries specifically to correct the mistakes of the previous one.</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>Why use it?</strong>
                        <p style={{ margin: '8px 0 0 0', color: 'var(--text-secondary)' }}>It routinely wins Kaggle Data Science competitions! By forcing models to hyper-focus on the hardest, most difficult data points, the final ensemble becomes incredibly accurate without needing massive neural networks.</p>
                    </div>
                    <div>
                        <strong style={{ color: 'var(--text-primary)', fontSize: '18px' }}>How does it work? (Real-World Example)</strong>
                        <p style={{ margin: '8px 0', color: 'var(--text-secondary)' }}>Imagine a factory producing cars, using a team of simple inspectors.</p>
                        <ul style={{ margin: 0, paddingLeft: '20px', color: 'var(--text-dim)' }}>
                            <li><strong>Inspector 1:</strong> Just checks if the car has 4 wheels. (Misses broken windows).</li>
                            <li><strong>Inspector 2:</strong> Sees that Inspector 1 missed the windows. So Inspector 2 <strong>only checks the windows</strong>.</li>
                            <li><strong>Inspector 3:</strong> Sees what both missed (maybe scratched paint) and hyper-focuses on the paint.</li>
                            <li>Together, this sequentially trained team forms an elite, flawless inspection unit!</li>
                        </ul>
                    </div>
                </div>
            </InfoCard>
        </Section>

        <Section title="Step-by-Step Mathematical Intuition" icon={Calculator} color="var(--accent-secondary)">
            <p style={{ marginBottom: '16px' }}>Let's break down AdaBoost (Adaptive Boosting) step-by-step.</p>
            
            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 1: Initialize Weights</h4>
                <p>We start by giving every single data point an equal "weight" (importance).</p>
                <MathBlock math="w_i^{t=1} = \frac{1}{N}" label="Initial Weight for N points" />
                <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}><em>Example: If we have 100 students taking a test, initially we care equally about all 100 students passing.</em></p>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 2: Train a Weak Learner & Calculate Error</h4>
                <p>We train our simple AI (like a decision tree that only splits once, called a "Stump"). We then check how bad it did by summing up the weights of the points it got wrong.</p>
                <MathBlock math="\epsilon_t = \sum_{\text{misclassified}} w_i" label="Total Error of Learner t" />
                <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}><em>Note: The error ε will always be a fraction between 0 and 1.</em></p>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 3: Calculate "Amount of Say" (Alpha)</h4>
                <p>How much should we trust this learner in the final ensemble vote? We calculate its "Amount of Say" (α). If it made few mistakes, it gets a loud voice. If it made many mistakes, it gets a quiet squeak.</p>
                <MathBlock math="\alpha_t = \frac{1}{2} \ln \left( \frac{1 - \epsilon_t}{\epsilon_t} \right)" label="Amount of Say Formula" />
                <ul style={{ fontSize: '14px', color: 'var(--text-dim)', marginTop: '8px', paddingLeft: '20px' }}>
                    <li>If error is tiny (e.g., 0.1), α is large + positive. (We trust it).</li>
                    <li>If error is exactly 50% (0.5), α is 0. (It's guessing randomly, ignore it).</li>
                    <li>If error is terrible (e.g., 0.9), α is large + negative. (It's consistently wrong, so we do the opposite of what it says!).</li>
                </ul>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--accent-warning)', marginBottom: '8px' }}>Step 4: Update the Weights (The Magic Step!)</h4>
                <p>This is the secret sauce. We punish the learner for its mistakes by mathematically increasing the weight of the data points it got wrong, and decreasing the weight of the points it got right.</p>
                <MathBlock math="w_i^{t+1} = w_i^t \cdot e^{\alpha_t}" label="For Incorrectly Classified Points (Weight INCREASES)" />
                <MathBlock math="w_i^{t+1} = w_i^t \cdot e^{-\alpha_t}" label="For Correctly Classified Points (Weight DECREASES)" />
                <p style={{ fontSize: '14px', color: 'var(--text-dim)' }}><em>After doing this, we normalize all the weights so they add up to 1 again. The next learner is forced to focus on the points with the biggest weights!</em></p>
            </div>
            
            <div className="glass-card" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--accent-primary)', marginBottom: '8px' }}>Step 5: The Final Ensemble Prediction</h4>
                <p>When a new data point comes in, all the learners cast their vote. We multiply their vote (+1 or -1) by their "Amount of Say" (α) and sum it up. The final prediction takes the sign of that sum.</p>
                <MathBlock math="H(x) = \text{sign}\left( \sum_{t=1}^{T} \alpha_t h_t(x) \right)" label="The Final Master Equation" />
            </div>
        </Section>

        <Section title="Real-World Walkthrough (Mini Dataset)" icon={Layers} color="var(--accent-secondary)">
            <p style={{ marginBottom: '16px' }}>Let's see the magic of weight updates in action with a tiny 3-point dataset. We want to predict if an email is Spam (+1) or Not Spam (-1).</p>
            
            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px', overflowX: 'auto' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Iteration 1: Initialization</h4>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', color: 'var(--text-secondary)', fontSize: '14px' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <th style={{ padding: '8px' }}>Email</th>
                            <th style={{ padding: '8px' }}>True Label</th>
                            <th style={{ padding: '8px' }}>Weight (w_1)</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style={{ padding: '8px' }}>1. "WINNER!"</td><td style={{ padding: '8px' }}>+1 (Spam)</td><td style={{ padding: '8px' }}>1/3 = 0.33</td></tr>
                        <tr><td style={{ padding: '8px' }}>2. "Hello Mom"</td><td style={{ padding: '8px' }}>-1 (Not)</td><td style={{ padding: '8px' }}>1/3 = 0.33</td></tr>
                        <tr><td style={{ padding: '8px' }}>3. "Free Money"</td><td style={{ padding: '8px' }}>+1 (Spam)</td><td style={{ padding: '8px' }}>1/3 = 0.33</td></tr>
                    </tbody>
                </table>
            </div>

            <div className="glass-card" style={{ padding: '24px', marginBottom: '24px' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Iteration 1: First Weak Learner</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>Learner 1 looks at the emails and predicts: +1, -1, AND -1. (It got Email #3 wrong!)</p>
                <ul style={{ fontSize: '14px', color: 'var(--text-dim)', paddingLeft: '20px' }}>
                    <li><strong>Error (ε):</strong> Sum of weights of incorrect points. Email #3 weight = 0.33. So ε = 0.33.</li>
                    <li><strong>Amount of Say (α):</strong> <code>0.5 * ln((1 - 0.33) / 0.33) = 0.5 * ln(2) ≈ 0.35</code></li>
                </ul>
            </div>

            <div className="glass-card" style={{ padding: '24px' }}>
                <h4 style={{ color: 'var(--text-primary)', marginBottom: '12px' }}>Iteration 2: Updating Weights</h4>
                <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>We mathematically update the weights. Correct predictions are shrunk by <code>e^-0.35</code> (approx 0.70). Wrong predictions are blown up by <code>e^0.35</code> (approx 1.42).</p>
                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse', color: 'var(--text-secondary)', fontSize: '14px', marginTop: '12px' }}>
                    <thead>
                        <tr style={{ borderBottom: '1px solid var(--border-glass)' }}>
                            <th style={{ padding: '8px' }}>Email</th>
                            <th style={{ padding: '8px' }}>Status</th>
                            <th style={{ padding: '8px' }}>New Raw Weight</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr><td style={{ padding: '8px' }}>1. "WINNER!"</td><td style={{ padding: '8px', color: 'var(--accent-primary)' }}>Correct</td><td style={{ padding: '8px' }}>0.33 * 0.70 = 0.23</td></tr>
                        <tr><td style={{ padding: '8px' }}>2. "Hello Mom"</td><td style={{ padding: '8px', color: 'var(--accent-primary)' }}>Correct</td><td style={{ padding: '8px' }}>0.33 * 0.70 = 0.23</td></tr>
                        <tr><td style={{ padding: '8px' }}>3. "Free Money"</td><td style={{ padding: '8px', color: 'var(--accent-danger)' }}>Wrong!</td><td style={{ padding: '8px' }}>0.33 * 1.42 = 0.47</td></tr>
                    </tbody>
                </table>
                <p style={{ fontSize: '14px', color: 'var(--text-dim)', marginTop: '12px' }}><em>Notice how Email #3's importance shot up drastically? After these are normalized, the next learner is heavily mathematically pressured into finally classifying "Free Money" correctly!</em></p>
            </div>
        </Section>
    </DeepDiveDoc>
);
