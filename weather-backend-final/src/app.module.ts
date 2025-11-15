import { Module, Controller, Get, Param } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';

@Controller('weather')
class WeatherController {
  @Get(':city')
  getWeather(@Param('city') city: string) {
    return {
      city: city,
      temperature: 25,
      condition: "Sunny",
      humidity: 65,
      windSpeed: 15,
      message: "Backend working with MongoDB connection!"
    };
  }
}

@Module({
  imports: [
    MongooseModule.forRoot('mongodb+srv://Jhade:Kahitano1@cluster0.7ajilc4.mongodb.net/weather-app')
  ],
  controllers: [WeatherController],
  providers: [],
})
export class AppModule {}