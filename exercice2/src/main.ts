// 20 coordonnées cartésiennes pour la régression linéaire
export const dataPoints = [
    { x: 1, y: 5.2 }, { x: 2, y: 7.1 }, { x: 3, y: 9.3 }, { x: 4, y: 11.0 },
    { x: 5, y: 12.8 }, { x: 6, y: 14.9 }, { x: 7, y: 16.7 }, { x: 8, y: 19.1 },
    { x: 9, y: 20.8 }, { x: 10, y: 23.2 }, { x: 11, y: 24.9 }, { x: 12, y: 27.0 },
    { x: 13, y: 28.8 }, { x: 14, y: 31.1 }, { x: 15, y: 32.7 }, { x: 16, y: 35.2 },
    { x: 17, y: 36.9 }, { x: 18, y: 39.1 }, { x: 19, y: 41.0 }, { x: 20, y: 42.8 }
];

interface Point {
    x: number;
    y: number;
}

interface RegressionResult {
    slope: number;
    intercept: number;
    correlation: number;
    equation: string;
}

class LinearRegression {
    private points: Point[];

    constructor(points: Point[]) {
        this.points = points;
    }

    calculate(): RegressionResult {
        const n = this.points.length;

        // Calcul des sommes
        const sumX = this.points.reduce((sum, p) => sum + p.x, 0);
        const sumY = this.points.reduce((sum, p) => sum + p.y, 0);
        const sumXY = this.points.reduce((sum, p) => sum + (p.x * p.y), 0);
        const sumX2 = this.points.reduce((sum, p) => sum + (p.x * p.x), 0);
        const sumY2 = this.points.reduce((sum, p) => sum + (p.y * p.y), 0);

        // Calcul de la pente (a)
        const slope = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);

        // Calcul de l'ordonnée à l'origine (b)
        const intercept = (sumY - slope * sumX) / n;

        // Calcul du coefficient de corrélation (r)
        const numerator = n * sumXY - sumX * sumY;
        const denomX = n * sumX2 - sumX * sumX;
        const denomY = n * sumY2 - sumY * sumY;
        const correlation = numerator / Math.sqrt(denomX * denomY);

        // Formatage de l'équation
        const sign = intercept >= 0 ? '+' : '';
        const equation = `y = ${slope.toFixed(4)}x ${sign} ${intercept.toFixed(4)}`;

        return { slope, intercept, correlation, equation };
    }
}

// Programme principal
function main(): void {
    console.log('Régression linéaire sur 20 coordonnées cartésiennes');
    console.log('====================================================');
    console.log('\nDonnées (20 points):');
    dataPoints.forEach((point, i) => {
        console.log(`Point ${i + 1}: (${point.x}, ${point.y})`);
    });

    const regression = new LinearRegression(dataPoints);
    const result = regression.calculate();

    console.log('\nRésultats de la régression linéaire:');
    console.log('====================================================\n');
    console.log(`Équation: ${result.equation}`);
    console.log(`Pente (a): ${result.slope.toFixed(6)}`);
    console.log(`Ordonnée (b): ${result.intercept.toFixed(6)}`);
    console.log(`Corrélation (r): ${result.correlation.toFixed(6)}`);
    console.log(`R² (qualité): ${(result.correlation * result.correlation * 100).toFixed(2)}%`);
}

if (require.main === module) {
    main();
}
