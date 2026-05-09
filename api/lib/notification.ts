import cron from 'node-cron'
import { NotificationService } from '../service/notification'
import { Server } from 'socket.io'

export function initNotification(io: Server) {
    cron.schedule('*/1 * * * *', async() => {
        console.log('Running cron notification reorder-point')

        const items = await NotificationService.reorderPointItem()

        const reorderItems = items.filter(
            item => item?.need_order
        )

        for (const item of reorderItems) {
            io.emit(
                'reorder-notification',
                item
            )
        }
    })
}