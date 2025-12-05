import React, { useState } from 'react';
import { View, Text, StyleSheet, Image, ScrollView, TouchableOpacity, Platform } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { FontAwesome } from '@expo/vector-icons';

export default function Recent() {
const allTransactions = [
    { id: 1, title: 'Cargills Rewards', date: '2023-02-16', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 2, title: 'Cargills Rewards', date: '2023-02-15', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 3, title: 'Cargills Rewards', date: '2023-02-14', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 4, title: 'Cargills Rewards', date: '2023-03-14', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 5, title: 'Cargills Rewards', date: '2023-03-14', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 6, title: 'Cargills Rewards', date: '2023-06-14', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 7, title: 'Cargills Rewards', date: '2023-03-14', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 8, title: 'Cargills Rewards', date: '2023-06-14', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 9, title: 'Cargills Rewards', date: '2023-07-14', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 10, title: 'Cargills Rewards', date: '2024-07-14', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 11, title: 'Cargills Rewards', date: '2024-02-14', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 12, title: 'Cargills Rewards', date: '2024-12-14', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 13, title: 'Cargills Rewards', date: '2023-12-14', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
    { id: 14, title: 'Cargills Rewards', date: '2023-12-14', points: '25 Points', kasi: '~0.005 Kasi', isPositive: true },
];

const [tempDate, setTempDate] = useState<Date>(new Date());

const [selectedYear, setSelectedYear] = useState<number | null>(null);
const [selectedMonth, setSelectedMonth] = useState<number | null>(null); // 0-11
const [selectedDay, setSelectedDay] = useState<number | null>(null);
const [showDatePicker, setShowDatePicker] = useState(false);
const [pickerStep, setPickerStep] = useState<'year' | 'month' | 'day'>('year');


const handleDateChange = (event: any, date?: Date) => {
  if (event.type === 'dismissed') {
    setShowDatePicker(false);
    setPickerStep('year');
    return;
  }

  if (date) {
    setTempDate(date); 

    if (pickerStep === 'year') {
      setSelectedYear(date.getFullYear());

      if (selectedMonth === null || selectedDay === null) {
        setPickerStep('month');
      } else {
        setShowDatePicker(false);
        setPickerStep('year');
      }
    } else if (pickerStep === 'month') {
      setSelectedMonth(date.getMonth());

      if (selectedDay === null) {
        setPickerStep('day');
      } else {
        setShowDatePicker(false);
        setPickerStep('year');
      }
    } else if (pickerStep === 'day') {
      setSelectedDay(date.getDate());
      setShowDatePicker(false);
      setPickerStep('year');
    }

  }
};


const filteredTransactions = allTransactions.filter(tx => {
  const txDate = new Date(tx.date);
  const matchYear = selectedYear ? txDate.getFullYear() === selectedYear : true;
  const matchMonth = selectedMonth !== null ? txDate.getMonth() === selectedMonth : true;
  const matchDay = selectedDay !== null ? txDate.getDate() === selectedDay : true;
  return matchYear && matchMonth && matchDay;
});

return (
    <View>
    {/* <Top /> */}
    <View style={styles.cardController}>
        <View style={styles.topCard}>
        <Text style={styles.welcome}>Recent Transaction</Text>

        <View style={styles.filters}>

            <TouchableOpacity style={styles.dropdown}>
                <Text style={styles.dropdownText}>Reward</Text>
                <FontAwesome name="caret-down" size={16} color="#555" />
            </TouchableOpacity>

            <TouchableOpacity
                style={styles.dropdown}
                onPress={() => {
                    if (showDatePicker) {
                        setShowDatePicker(false);
                        setPickerStep('year');
                        setSelectedYear(null);
                        setSelectedMonth(null);
                        setSelectedDay(null);
                    } else {
                        setPickerStep('year');
                        setShowDatePicker(true);
                        setSelectedYear(null);
                        setSelectedMonth(null);
                        setSelectedDay(null);
                        setTempDate(new Date());
                    }
                }}>
                <Text style={styles.dropdownText}>
                    {selectedYear
                    ? `${selectedYear}${selectedMonth !== null ? '-' + String(selectedMonth + 1).padStart(2, '0') : ''}${selectedDay !== null ? '-' + String(selectedDay).padStart(2, '0') : ''}`
                    : 'Date'}
                </Text>
                <FontAwesome name="calendar" size={16} color="#555" />
            </TouchableOpacity>

        </View>
            {showDatePicker && ( <DateTimePicker value={tempDate} mode="date" display={Platform.OS === 'ios' ? 'spinner' : 'default'} onChange={handleDateChange}/> )}

        <ScrollView style={{ marginTop: 10 }}>
            {filteredTransactions.map((tx, index) => (
            <View key={tx.id}>
                <View style={styles.transaction}>
                <Image source={require('assets/bar/image3.png')} style={styles.txIcon} />
                <View style={styles.txDetails}>
                    <Text style={styles.txTitle}>{tx.title}</Text>
                    <Text style={styles.txDate}>{tx.date}</Text>
                </View>
                <View style={styles.txPoints}>
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    {tx.isPositive && (
                        <FontAwesome name="caret-up" size={14} color="green" style={{ marginRight: 4 }} />
                    )}
                    <Text style={[styles.txPointText, { color: tx.isPositive ? 'green' : 'red' }]}>
                        {tx.points}
                    </Text>
                    </View>
                    <Text style={styles.txKasi}>{tx.kasi}</Text>
                </View>
                </View>

                {index < filteredTransactions.length - 1 && <View style={styles.divider} />}
            </View>
            ))}

            {filteredTransactions.length === 0 && (
            <Text style={{ textAlign: 'center', marginTop: 20, color: '#888' }}>No transactions on this date</Text>)}
        </ScrollView>
        </View>
    </View>
    {/* <Bottom  /> */}
    </View>
    );
}

const styles = StyleSheet.create({
topCard: {
    width: '105%',
    height: '91%',
    backgroundColor: 'white',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginTop: '10.5%',
    padding: 20,
},
cardController: {
    alignItems: 'center',
    justifyContent: 'center',
    width: '90%',
    marginLeft: 'auto',
    marginRight: 'auto',
    marginTop: '-10%',
},
welcome: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#00244B',
    marginBottom: 15,
    textAlign: 'center',
},
filters: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
},
dropdown: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#eee',
    padding: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    width: '45%',
    justifyContent: 'space-between',
},
dropdownText: {
    fontSize: 14,
    color: '#333',
},
divider: {
    height: 1,
    backgroundColor: '#ccc',
    marginVertical: 8,
},
transaction: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 10,
},
txIcon: {
    width: 30,
    height: 30,
    marginRight: 10,
    borderRadius: 5,
},
txDetails: {
    flex: 1,
},
txTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#00244B',
},
txDate: {
    fontSize: 12,
    color: '#777',
},
txPoints: {
    alignItems: 'flex-end',
},
txPointText: {
    fontSize: 14,
    fontWeight: 'bold',
},
txKasi: {
    fontSize: 12,
    color: '#888',
},
});