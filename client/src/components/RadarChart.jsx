import { Radar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
  Legend
} from 'chart.js';

ChartJS.register(RadialLinearScale, PointElement, LineElement, Filler, Tooltip, Legend);

const RadarChart = ({ scores }) => {
  const data = {
    labels: ['Activity', 'Code Quality', 'Diversity', 'Community', 'Hiring Ready'],
    datasets: [{
      label: 'Score',
      data: [
        scores.activity,
        scores.codeQuality,
        scores.diversity,
        scores.community,
        scores.hiringReady
      ],
      backgroundColor: 'rgba(102, 126, 234, 0.2)',
      borderColor: '#667eea',
      borderWidth: 2,
      pointBackgroundColor: '#667eea',
    }]
  };

  const options = {
    scales: {
      r: {
        min: 0,
        max: 100,
        ticks: { color: '#aaa', stepSize: 20 },
        grid: { color: 'rgba(255,255,255,0.1)' },
        pointLabels: { color: '#fff', font: { size: 13 } }
      }
    },
    plugins: {
      legend: { display: false }
    }
  };

  return (
    <div style={styles.container}>
      <h3 style={styles.title}>📊 Score Breakdown</h3>
      <div style={styles.chart}>
        <Radar data={data} options={options} />
      </div>
    </div>
  );
};

const styles = {
  container: {
    background: 'rgba(255,255,255,0.05)',
    borderRadius: '16px',
    padding: '24px',
    marginBottom: '24px',
  },
  title: {
    color: '#fff',
    marginBottom: '20px',
    fontSize: '1.3rem',
  },
  chart: {
    maxWidth: '400px',
    margin: '0 auto',
  }
};

export default RadarChart;
