import { Layout } from './components/Layout'
import { GalaxyView } from './views/GalaxyView'
import { DashboardView } from './views/DashboardView'
import { ReceiptsView } from './views/ReceiptsView'
import { CampaignsView } from './views/CampaignsView'
import { OpportunitiesView } from './views/OpportunitiesView'
import { ExportView } from './views/ExportView'
import { useAppStore } from './store/useAppStore'

export default function App() {
  const store = useAppStore()

  return (
    <Layout activeTab={store.activeTab} onTabChange={store.setActiveTab}>
      {store.loadError && (
        <div style={{
          padding: '10px 16px',
          marginBottom: '16px',
          background: 'rgba(239, 68, 68, 0.1)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '8px',
          color: '#f87171',
          fontSize: '0.85rem',
        }}>
          ⚠ {store.loadError}
        </div>
      )}

      {store.activeTab === 'galaxy'         && <GalaxyView onNavigate={store.setActiveTab} onViewMissionQueue={() => store.setActiveTab('dashboard')} hasData={store.receipts.length > 0} />}
      {store.activeTab === 'dashboard'      && <DashboardView store={store} />}
      {store.activeTab === 'receipts'       && <ReceiptsView store={store} />}
      {store.activeTab === 'campaigns'      && <CampaignsView />}
      {store.activeTab === 'opportunities'  && <OpportunitiesView store={store} />}
      {store.activeTab === 'export'         && <ExportView store={store} />}
    </Layout>
  )
}
