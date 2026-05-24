import {
  WebSocketGateway,
  WebSocketServer,
  OnGatewayConnection,
  OnGatewayDisconnect
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { RedisService } from '../redis/redis.service';

// Mengizinkan aplikasi React (biasanya di port 5173/3000) untuk terhubung
@WebSocketGateway({ cors: { origin: '*' } })
export class LeaderboardGateway implements OnGatewayConnection, OnGatewayDisconnect {

  @WebSocketServer()
  server: Server;

  constructor(private readonly redisService: RedisService) { }

  handleConnection(client: Socket) {
    console.log(`Pemain terhubung ke soket: ${client.id}`);
    // Saat pemain baru buka web, kita bisa langsung kirim ranking saat ini
    this.broadcastLeaderboard();
  }

  handleDisconnect(client: Socket) {
    console.log(`Pemain terputus: ${client.id}`);
  }

  // Fungsi ini akan dipanggil setiap kali ada skor baru yang masuk
  async broadcastLeaderboard() {
    const redis = this.redisService.getClient();

    // Ambil Top 10 pemain dari Redis (Diurutkan dari tertinggi ke terendah)
    // Format balasan Redis: ["user1", "120", "user2", "115"]
    const rawData = await redis.zrange('global_leaderboard', 0, 9, 'REV', 'WITHSCORES');

    // Rapikan datanya menjadi array of objects JSON
    const leaderboard: { username: string; wpm: number }[] = [];
    for (let i = 0; i < rawData.length; i += 2) {
      leaderboard.push({
        username: rawData[i],
        wpm: parseInt(rawData[i + 1], 10),
      });
    }

    // Pancarkan data rapi tersebut ke semua React frontend
    this.server.emit('leaderboardUpdate', leaderboard);
  }
}