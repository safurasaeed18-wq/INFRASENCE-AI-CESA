import { createDataStatus, DATA_STATUS } from '../../domain/dataStatus'

export const dashboardDataStatus = createDataStatus({
  status: DATA_STATUS.DEMO,
  source: 'Illustrative portfolio dataset',
})

export const bridgeMonitoringDataStatus = createDataStatus({
  status: DATA_STATUS.DEMO,
  source: 'Illustrative bridge monitoring dataset',
})
