import { Dimensions, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native'
import React, { useState, Dispatch, SetStateAction } from 'react'
import { Ionicons } from '@expo/vector-icons';

const { width, height } = Dimensions.get('window');

const CONVERSION_RATE = 1000; // 1 Kasi = 1000 Star Points
const CARD_WIDTH = Math.min(350, width - 48);

interface ConvertButtonProps {
  onPress: () => void;
  isSwapped: boolean;
}

interface CurrencyCardProps {
  type: 'kasi' | 'starPoints';
  balance: number;
  value: string;
  onValueChange: Dispatch<SetStateAction<string>>;
  onFocus: () => void;
  placeholder?: string;
  editable?: boolean;
}

const ConversionArrow = React.memo(() => (
  <View style={styles.arrowContainer}>
    <View style={styles.arrowCircle}>
      <View style={styles.arrowStack}>
        <Ionicons name="chevron-down" size={20} color="black" style={styles.firstArrow} />
        <Ionicons name="chevron-down" size={20} color="black" style={styles.secondArrow} />
      </View>
    </View>
  </View>
));

const ConvertButton: React.FC<ConvertButtonProps> = React.memo(({ onPress, isSwapped }) => (
  <TouchableOpacity style={styles.convertButton} onPress={onPress}>
    <Text style={styles.convertButtonText}>
      {isSwapped ? 'Convert Star Points for Kasi' : 'Convert Kasi for Star Points'}
    </Text>
  </TouchableOpacity>
));

const CurrencyCard: React.FC<CurrencyCardProps> = React.memo(({
  type,
  balance,
  value,
  onValueChange,
  onFocus,
  placeholder = "0",
  editable = true
}) => {
  const isKasi = type === 'kasi';
  const cardStyle = isKasi ? styles.kasiCard : styles.starPointsCard;
  const title = isKasi ? 'Kasi' : 'Star Points';

  return (
    <View style={cardStyle}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardTitle}>{title}</Text>
        <TouchableOpacity>
          <Ionicons name="chevron-down" size={24} color="#FFC941" />
        </TouchableOpacity>
      </View>
      <Text style={styles.balanceText}>Balance : {balance}</Text>
      <TextInput
        style={[
          styles.amountText,
          styles.inputText,
          !editable && styles.disabledInput
        ]}
        value={value}
        onChangeText={onValueChange}
        keyboardType="numeric"
        placeholder={placeholder}
        placeholderTextColor="#ccc"
        onFocus={onFocus}
        editable={editable}
      />
    </View>
  );
});

const PointsConvertScreen = () => {
  const [kasiBalance] = useState(1000);
  const [starPoints] = useState(0);
  const [kasiInput, setKasiInput] = useState('');
  const [starPointsInput, setStarPointsInput] = useState('');
  const [activeCard, setActiveCard] = useState<'kasi' | 'starPoints' | null>(null);
  const [isSwapped, setIsSwapped] = useState(false);

  const handleConvertPress = () => {
    setIsSwapped(!isSwapped);
  };

  return (
    <View style={styles.container}>
      <View style={styles.box_container}>
        <Text style={styles.txt_convert}>Convert</Text>
        <Text style={styles.txt_convert2}>Kasi 1 = Rs.1000</Text>
        <View>
          <CurrencyCard
            type="kasi"
            balance={starPoints}
            value={starPointsInput}
            onValueChange={setStarPointsInput}
            onFocus={() => setActiveCard('kasi')}
            editable={true}
          />
          <View style={styles.convertArrow}>
            <ConversionArrow />
          </View>
          <CurrencyCard
            type="starPoints"
            balance={starPoints}
            value={starPointsInput}
            onValueChange={setStarPointsInput}
            onFocus={() => setActiveCard('starPoints')}
            editable={activeCard === 'starPoints'}
          />
        </View>
        <ConvertButton
          onPress={handleConvertPress}
          isSwapped={isSwapped}
        />
      </View>
    </View>
  )
}

export default PointsConvertScreen

const styles = StyleSheet.create({
  cardContainer: {
    position: 'relative',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  convertArrow: {
    position: 'absolute',
    top:90,
    right:0,
    left:0
  },
  container: {
    width: '100%',
    height: '100%',
    backgroundColor: '#F5F5F5',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 20
  },
  balanceText: {
    fontSize: 15,
    color: '#FFFFFF',
    marginBottom: 8,
  },
  amountText: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  inputText: {
    borderBottomWidth: 1,
    borderColor: '#fff',
    paddingRight: 8,
    textAlign: 'right',
    fontSize: 36,
    color: '#fff',
    minWidth: 100,
  },
  disabledInput: {
    opacity: 0.6,
  },
  kasiCard: {
    backgroundColor: '#1C1C1E',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    height: 120,
    justifyContent: 'center',
    width: CARD_WIDTH,
    alignSelf: 'center',
  },
  starPointsCard: {
    backgroundColor: '#8B0000',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
    height: 120,
    justifyContent: 'center',
    width: CARD_WIDTH,
    alignSelf: 'center',
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-start',
    marginBottom: 0,
    paddingTop: 20
  },
  cardTitle: {
    fontSize: 22,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  txt_convert: {
    fontWeight: '900',
    fontSize: 30,
    paddingTop: 20
  },
  txt_convert2: {
    width: '90%',
    marginBottom:10,
  },
  box_container: {
    width: '90%',
    height: 'auto',
    backgroundColor: '#FFFFFF',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderRadius: 20
  },
  arrowContainer: {
    alignItems: 'center',
    marginVertical: 16,
    justifyContent: 'center',
    zIndex: 2,
  },
  arrowCircle: {
    width: 45,
    height: 45,
    borderRadius: 23,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  arrowStack: {
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  firstArrow: {
    marginBottom: -12,
    height: 20,
    lineHeight: 20,
  },
  secondArrow: {
    marginTop: 1,
    height: 20,
    lineHeight: 20,
  },
  convertButton: {
    backgroundColor: '#003366',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
    marginVertical: 20,
    width: '80%',
  },
  convertButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
})