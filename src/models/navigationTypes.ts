import {
  CompositeNavigationProp,
  NavigatorScreenParams,
} from "@react-navigation/native";
import { Season, Trailer, VodDetail } from "./movie";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { BottomTabNavigationProp } from "@react-navigation/bottom-tabs";

export type MainNavigationProp = CompositeNavigationProp<
  NativeStackNavigationProp<MainStackParamList>,
  BottomTabNavigationProp<BottomTabParamList>
>;

export type BottomTabParamList = {
  Search: undefined;
  Home: undefined;
  Genres: undefined;
  MyVideos: undefined;
  Subscriptions: undefined;
};

export type MainStackParamList = {
  HomeMain: NavigatorScreenParams<BottomTabParamList>;
  DetailVideo: { videoId: number };
  AllVideosCategory: { categoryId: number; name: string };
  Episodes: {
    seasonId: any;
    color: any;
    seasons?: Season[] | null;
    data?: VodDetail;
    trailers?: Trailer[] | null;
  };
  PlayTrailer: {
    url: string;
    title: string;
    subtitle: string;
  };
  PlayVideo: {
    episodeId: number;
    seasons?: Season[] | null;
  };
  Exit: undefined;
  Profile: undefined;
  Unauthorized: undefined;
};

export type AuthStackParalList = {
  Welcome: undefined;
  Signin: undefined;
  Login: undefined;
  EnterCode: {
    phone: string;
    signCode: string;
    deviceId: string;
  };
  Exit: undefined;
};

export type SubscriptionStackParamList = {
  SubscriptionsMain: undefined;
  SubscriptionDetail: {
    id: number;
  };
};

export type ProfileStackParalList = {
  ProfileMain: undefined;
  LogoutConfirm: undefined;
};
export type ProfileHomeBottomTabParamList = {
  Account: undefined;
  Subscriptions: undefined;
  FAQ: undefined;
  Terms: undefined;
  Logout: undefined;
};
