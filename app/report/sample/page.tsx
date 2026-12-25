import ReportView from '@/components/ReportView';
import { SAMPLE } from '@/lib/sample';

export const metadata = { title: 'Sample business succession report', description: 'A full sample report for an illustrative Indian distributor: three scores with weights, ten succession paths, an indicative value range and next actions.', alternates: { canonical: '/report/sample' } };

export default function SampleReport() {
  return <ReportView s={SAMPLE} unlocked sample />;
}
