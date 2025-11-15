import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Weather } from './weather.schema';
import axios from 'axios';

@Injectable()
export class WeatherService {
  constructor(@InjectModel(Weather.name) private weatherModel: Model<Weather>) {}

  async getWeather(city: string) {
    try {
      // Call OpenWeatherMap API
      const response = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=YOUR_API_KEY`
      );

      const weatherData = response.data;

      // Save to database
      const weather = new this.weatherModel({
        city: weatherData.name,
        temperature: Math.round(weatherData.main.temp),
        condition: weatherData.weather[0].main,
      });
      await weather.save();

      // Return simple weather data
      return {
        city: weatherData.name,
        temperature: Math.round(weatherData.main.temp),
        condition: weatherData.weather[0].main,
        humidity: weatherData.main.humidity,
        windSpeed: weatherData.wind.speed,
      };
    } catch (error) {
      throw new Error('Weather data not found');
    }
  }

  async getHistory() {
    return await this.weatherModel.find().sort({ timestamp: -1 }).limit(10);
  }
}