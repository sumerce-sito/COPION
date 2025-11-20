import { FileText, AlertTriangle, CheckCircle, HelpCircle, Cpu } from 'lucide-react';

export const MAX_FILE_SIZE_MB = 10;
export const SUPPORTED_MIME_TYPES = [
  'application/pdf',
  'text/plain',
];

// Helper to map types to colors/icons
export const SECTION_TYPE_CONFIG = {
  original: {
    color: 'text-green-600 bg-green-50 border-green-200',
    icon: CheckCircle,
    label: 'Original'
  },
  suspicious: {
    color: 'text-red-600 bg-red-50 border-red-200',
    icon: AlertTriangle,
    label: 'Posible Plagio'
  },
  ai_generated: {
    color: 'text-purple-600 bg-purple-50 border-purple-200',
    icon: Cpu,
    label: 'Generado por IA'
  },
  hybrid: {
    color: 'text-yellow-600 bg-yellow-50 border-yellow-200',
    icon: HelpCircle,
    label: 'Híbrido / Editado'
  }
};