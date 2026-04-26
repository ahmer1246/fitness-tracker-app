export  type Exercise = {
  id: string;
  title: string;
  desc: string;
  img: string;
};

export type RootStackParamList = {
  Home: undefined;
  Details: { item: Exercise };
  Add: undefined;
};

export default {}