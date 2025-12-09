import React, { useState, useEffect, useMemo } from 'react';
import { ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Line, ComposedChart } from 'recharts';
import { motion } from 'framer-motion';
import { RefreshCw, CheckCircle, AlertCircle, Info } from 'lucide-react';

const DATA_POINTS = 50;

// Simple linear regression helper
const calculateRegression = (data) => {
    const n = data.length;
    let sumX = 0, sumY = 0, sumXY = 0, sumXX = 0;

    data.forEach(p => {
        sumX += p.x;
        sumY += p.y;
        sumXY += p.x * p.y;
        sumXX += p.x * p.x;
    });

    const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX);
    const intercept = (sumY - slope * sumX) / n;

    return { slope, intercept };
};

const ResidualVisualizer = () => {
    const [scenario, setScenario] = useState('good'); // 'good', 'nonlinear', 'heteroscedastic'
    const [data, setData] = useState([]);
    const [model, setModel] = useState({ slope: 0, intercept: 0 });

    const generateData = () => {
        const newData = [];
        for (let i = 0; i < DATA_POINTS; i++) {
            const x = i * (10 / DATA_POINTS); // range 0 to 10
            let y_true, noise, y_obs;

            // Base noise
            const baseNoise = (Math.random() - 0.5) * 3;

            if (scenario === 'good') {
                // Linear relation
                y_true = 2 * x + 5;
                noise = baseNoise;
            } else if (scenario === 'nonlinear') {
                // Quadratic relation but we will fit linear
                y_true = 0.5 * (x - 5) ** 2 + 2;
                noise = baseNoise;
            } else if (scenario === 'heteroscedastic') {
                // Linear relation but noise increases with x
                y_true = 2 * x + 5;
                noise = (Math.random() - 0.5) * (1 + x * 1.5);
            }

            y_obs = y_true + noise;
            newData.push({ x, y: y_obs });
        }

        // Fit linear model to the generated data
        const { slope, intercept } = calculateRegression(newData);

        // Calculate residuals and predicted values
        const validSlope = isNaN(slope) ? 0 : slope;
        const validIntercept = isNaN(intercept) ? 0 : intercept;

        const processedData = newData.map(p => {
            const y_pred = validSlope * p.x + validIntercept;
            return {
                ...p,
                y_pred,
                residual: p.y - y_pred
            };
        });

        setData(processedData);
        setModel({ slope: validSlope, intercept: validIntercept });
    };

    useEffect(() => {
        generateData();
    }, [scenario]);

    const fitQuality = useMemo(() => {
        if (scenario === 'good') return {
            status: 'Good Fit',
            color: '#22c55e',
            desc: 'Residuals are randomly scattered around zero. No pattern indicates the linear model captures the data trend well.'
        };
        if (scenario === 'nonlinear') return {
            status: 'Bad Fit (Non-Linearity)',
            color: '#ef4444',
            desc: 'Residuals show a clear U-shape pattern. This indicates the linear model is missing a non-linear trend in the data.'
        };
        return {
            status: 'Bad Fit (Heteroscedasticity)',
            color: '#f59e0b',
            desc: 'Residuals fan out as X increases. The variance of errors is not constant, violating homoscedasticity assumption.'
        };
    }, [scenario]);

    return (
        <div className="container">

            {/* Controls */}
            <div className="controls">
                <div className="toggle-group">
                    {['good', 'nonlinear', 'heteroscedastic'].map((s) => (
                        <button
                            key={s}
                            onClick={() => setScenario(s)}
                            className={`toggle-btn ${scenario === s ? 'active' : ''}`}
                        >
                            {s === 'good' ? 'Linear (Good)' : s === 'nonlinear' ? 'Non-Linear' : 'Heteroscedastic'}
                        </button>
                    ))}
                </div>

                <button
                    onClick={generateData}
                    className="regenerate-btn"
                >
                    <RefreshCw size={16} /> Regenerate Data
                </button>
            </div>

            {/* Explanation Box */}
            <motion.div
                key={scenario}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="explanation-box"
                style={{ borderColor: fitQuality.color, backgroundColor: `${fitQuality.color}10` }}
            >
                {scenario === 'good' ? <CheckCircle color={fitQuality.color} /> : <AlertCircle color={fitQuality.color} />}
                <div>
                    <h3 style={{ color: fitQuality.color, fontWeight: 'bold', marginBottom: '0.25rem' }}>{fitQuality.status}</h3>
                    <p style={{ margin: 0 }}>{fitQuality.desc}</p>
                </div>
            </motion.div>

            {/* Charts Grid */}
            <div className="charts-grid">

                {/* Model Fit Chart */}
                <div className="card chart-card">
                    <h3 className="chart-header">
                        <Info size={18} className="text-secondary" style={{ color: '#38bdf8' }} />
                        Model Fit (X vs Y)
                    </h3>
                    <div className="chart-area">
                        <ResponsiveContainer width="100%" height="100%">
                            <ComposedChart data={data} margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis
                                    dataKey="x"
                                    type="number"
                                    domain={[0, 10]}
                                    label={{ value: 'Independent Variable (X)', position: 'bottom', offset: 0, fill: '#94a3b8' }}
                                    tick={{ fill: '#94a3b8' }}
                                />
                                <YAxis
                                    label={{ value: 'Dependent Variable (Y)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
                                    tick={{ fill: '#94a3b8' }}
                                />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                    formatter={(value) => value.toFixed(2)}
                                    labelFormatter={(value) => `X: ${value.toFixed(2)}`}
                                />
                                <Scatter name="Observed" data={data} fill="#38bdf8" fillOpacity={0.6} />
                                <Line
                                    type="monotone"
                                    dataKey="y_pred"
                                    stroke="#f472b6"
                                    strokeWidth={3}
                                    dot={false}
                                    activeDot={false}
                                    name="Model Prediction"
                                />
                            </ComposedChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Residual Plot */}
                <div className="card chart-card">
                    <h3 className="chart-header">
                        <Info size={18} style={{ color: '#22c55e' }} />
                        Residual Plot (X vs Residuals)
                    </h3>
                    <div className="chart-area">
                        <ResponsiveContainer width="100%" height="100%">
                            <ScatterChart margin={{ top: 10, right: 10, bottom: 20, left: 10 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                                <XAxis
                                    dataKey="x"
                                    type="number"
                                    domain={[0, 10]}
                                    label={{ value: 'Independent Variable (X)', position: 'bottom', offset: 0, fill: '#94a3b8' }}
                                    tick={{ fill: '#94a3b8' }}
                                />
                                <YAxis
                                    dataKey="residual"
                                    label={{ value: 'Residuals (Y - Pred)', angle: -90, position: 'insideLeft', fill: '#94a3b8' }}
                                    tick={{ fill: '#94a3b8' }}
                                />
                                <ReferenceLine y={0} stroke="#ef4444" strokeDasharray="3 3" />
                                <Tooltip
                                    cursor={{ strokeDasharray: '3 3' }}
                                    contentStyle={{ backgroundColor: '#1e293b', borderColor: '#334155', color: '#f8fafc' }}
                                    itemStyle={{ color: '#f8fafc' }}
                                    formatter={(value) => value.toFixed(2)}
                                />
                                <Scatter name="Residuals" data={data} fill="#a78bfa" />
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                </div>

            </div>
        </div>
    );
};

export default ResidualVisualizer;
