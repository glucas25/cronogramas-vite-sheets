import type { CronogramaTipo } from '../types/cronograma';
import { ENABLE_TALLERES_VISITAS } from '../config';

interface TabSelectorProps {
    currentTab: CronogramaTipo;
    onTabChange: (tab: CronogramaTipo) => void;
}

const TabSelector = ({ currentTab, onTabChange }: TabSelectorProps) => {
    const tabs: { id: CronogramaTipo; label: string; icon: string }[] = [
        { id: 'inicio', label: 'Eventos Próximos', icon: '📅' },
        { id: 'academico', label: 'Cronograma', icon: '📚' },
        { id: 'civico', label: 'Momentos Cívicos', icon: '🏛️' },
        { id: 'vicerrectorado', label: 'Documentos', icon: '📋' }
    ];

    // Añadir pestañas opcionales si la feature flag está activada
    if (ENABLE_TALLERES_VISITAS) {
        tabs.push({ id: 'talleres', label: 'Talleres a Padres', icon: '👨‍👩‍👧‍👦' });
        tabs.push({ id: 'visitas', label: 'Visitas Aúlicas', icon: '🏫' });
    }

    return (
        <nav className="tab-navigation">
            {tabs.map(tab => (
                <a
                    key={tab.id}
                    href="#"
                    className={`tab-link ${currentTab === tab.id ? 'active' : ''}`}
                    onClick={(e) => {
                        e.preventDefault();
                        onTabChange(tab.id);
                    }}
                >
                    <span className="tab-icon">{tab.icon}</span>
                    <span className="tab-label">{tab.label}</span>
                </a>
            ))}
        </nav>
    );
};

export default TabSelector;
