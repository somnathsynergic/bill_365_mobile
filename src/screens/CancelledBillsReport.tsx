import React from "react"
import {
  StyleSheet,
  ScrollView,
  SafeAreaView,
  View,
  ToastAndroid,
  TextStyle,
  ViewStyle,
  useColorScheme,
} from "react-native"

import HeaderImage from "../components/HeaderImage"
import { greenRep, greenRepDark } from "../resources/images"
import { usePaperColorScheme } from "../theme/theme"
import { DataTable, Text } from "react-native-paper"
import DatePicker from "react-native-date-picker"
import ButtonPaper from "../components/ButtonPaper"
import { useContext, useState } from "react"
import normalize from "react-native-normalize"
import { formattedDate } from "../utils/dateFormatter"
import { loginStorage } from "../storage/appStorage"
import {
  BasicReportCredentials,
  CancelledBillsReportData
} from "../models/api_types"
import SurfacePaper from "../components/SurfacePaper"
import { useBluetoothPrint } from "../hooks/printables/useBluetoothPrint"
import useCancelledBillsReport from "../hooks/api/useCancelledBillsReport"
import { AppStoreContext } from "../models/custom_types"
import { AppStore } from "../context/AppContext"

function CancelledBillsReportScreen() {
  const theme = usePaperColorScheme()
  const colorScheme = useColorScheme()
  const { receiptSettings } = useContext<AppStoreContext>(AppStore)
  const loginStore = JSON.parse(loginStorage.getString("login-data") as string)

  const { fetchCancelledBills } = useCancelledBillsReport()
  const { printCancelledBillsReport } = useBluetoothPrint()

  const [cancelledBillsReport, setCancelledBillsReport] = useState<
    CancelledBillsReportData[]
  >(() => [])

  const [fromDate, setFromDate] = useState(() => new Date())
  const [toDate, setToDate] = useState(() => new Date())
  const [openFromDate, setOpenFromDate] = useState(() => false)
  const [openToDate, setOpenToDate] = useState(() => false)

  const [isLoading, setIsLoading] = useState(() => false)
  const [isDisabled, setIsDisabled] = useState(() => false)

  const formattedFromDate = formattedDate(fromDate)
  const formattedToDate = formattedDate(toDate)

  const handleGetCollectionReport = async (
    fromDate: string,
    toDate: string,
  ) => {
    if (fromDate > toDate) {
      ToastAndroid.show(
        "From date must be lower than To date.",
        ToastAndroid.SHORT,
      )
      return
    }

    let cancelledBillsCredObject: BasicReportCredentials = {
      from_date: fromDate,
      to_date: toDate,
      comp_id: loginStore?.comp_id,
      br_id: loginStore?.br_id,
      // user_id: loginStore?.user_id
    }

    setIsDisabled(true)
    setIsLoading(true)
    await fetchCancelledBills(cancelledBillsCredObject)
      .then(res => {
        setCancelledBillsReport(res?.data)
        console.log("XXXXXXXXXXXXXXXXX", res?.data)
      })
      .catch(err => {
        ToastAndroid.show("Error during fetching report.", ToastAndroid.SHORT)
      })
    setIsDisabled(false)
    setIsLoading(false)
  }

  const handlePrint = (
    cancelledBills: CancelledBillsReportData[],
    fromDate: string,
    toDate: string,
  ) => {
    if (cancelledBills.length !== 0) {
      printCancelledBillsReport(cancelledBills, fromDate, toDate)
    } else {
      ToastAndroid.show("No Cancelled Report Found!", ToastAndroid.SHORT)
      return
    }
  }

  const titleTextStyle: TextStyle = {
    color: 'white'
  }

  const titleStyle: ViewStyle = {
    backgroundColor: '#008181'
  }

  // let totalSummary: number = 0
  // let totalCancelled: number = 0
  let totalNetAmount: number = 0
  let totalQty: number = 0

  return (
    // <SafeAreaView
    //   style={[styles.container, { backgroundColor: theme.colors.background }]}>
    //   <ScrollView keyboardShouldPersistTaps="handled">
    //     <View style={{ alignItems: "center" }}>
    //       <HeaderImage
    //         isBackEnabled
    //         imgLight={greenRep}
    //         imgDark={greenRepDark}
    //         borderRadius={30}
    //         blur={10}>
    //         Cancelled Bills Report
    //       </HeaderImage>
    //     </View>
    //     <View
    //       style={{
    //         padding: normalize(10),
    //         flexDirection: "row",
    //         justifyContent: "space-around",
    //         alignItems: "center",
    //       }}>
    //       <ButtonPaper
    //         textColor={'#008181'}
    //         onPress={() => setOpenFromDate(true)}
    //         mode="text">
    //         FROM: {fromDate?.toLocaleDateString("en-GB")}
    //       </ButtonPaper>
    //       <ButtonPaper
    //         textColor={'#008181'}
    //         onPress={() => setOpenToDate(true)}
    //         mode="text">
    //         TO: {toDate?.toLocaleDateString("en-GB")}
    //       </ButtonPaper>

    //       <DatePicker
    //         modal
    //         mode="date"
    //         // minimumDate={toDate.setMonth(toDate.getMonth() - 1)}
    //         open={openFromDate}
    //         date={fromDate}
    //         onConfirm={date => {
    //           setOpenFromDate(false)
    //           setFromDate(date)
    //         }}
    //         onCancel={() => {
    //           setOpenFromDate(false)
    //         }}
    //       />
    //       <DatePicker
    //         modal
    //         mode="date"
    //         open={openToDate}
    //         date={toDate}
    //         onConfirm={date => {
    //           setOpenToDate(false)
    //           setToDate(date)
    //         }}
    //         onCancel={() => {
    //           setOpenToDate(false)
    //         }}
    //       />
    //     </View>

    //     <View
    //       style={{
    //         paddingHorizontal: normalize(20),
    //         paddingBottom: normalize(10),
    //       }}>
    //       <ButtonPaper
    //         onPress={() =>
    //           handleGetCollectionReport(formattedFromDate, formattedToDate)
    //         }
    //         mode="contained-tonal"
    //         buttonColor={'#008181'}
    //         textColor={'white'}
    //         disabled={isDisabled}
    //         loading={isLoading}>
    //         SUBMIT
    //       </ButtonPaper>
    //     </View>

    //     {cancelledBillsReport.length>0 && <SurfacePaper backgroundColor={theme.colors.surface}>
    //       <DataTable>
    //         <DataTable.Header style={titleStyle}>
    //           {/* <DataTable.Title>Name</DataTable.Title>
    //         <DataTable.Title>Phone</DataTable.Title> */}
    //           {/* <DataTable.Title>Tnx. Date</DataTable.Title> */}
    //           <DataTable.Title textStyle={titleTextStyle}>Rcpt. No.</DataTable.Title>
    //           {/* <DataTable.Title textStyle={titleTextStyle}>Pay Mode</DataTable.Title> */}
    //           <DataTable.Title textStyle={titleTextStyle}>Qty.</DataTable.Title>
    //           <DataTable.Title textStyle={titleTextStyle}>Price</DataTable.Title>
    //           {receiptSettings?.gst_flag === "Y" && (
    //             <DataTable.Title textStyle={titleTextStyle}>GST</DataTable.Title>
    //           )}
    //           <DataTable.Title textStyle={titleTextStyle}>Dis.</DataTable.Title>
    //           <DataTable.Title textStyle={titleTextStyle}>Total Amt.</DataTable.Title>
    //         </DataTable.Header>

    //         {cancelledBillsReport.map(item => {
    //           let totalGST: number = 0

    //           totalGST += item?.cgst_amt + item?.sgst_amt
    //           totalNetAmount += item?.net_amt
    //           totalQty += item?.no_of_items

    //           return (
    //             <DataTable.Row key={item?.receipt_no}>
    //               {/* <DataTable.Cell>{item?.cust_name}</DataTable.Cell>
    //           <DataTable.Cell>{item?.phone_no}</DataTable.Cell> */}
    //               {/* <DataTable.Cell>{new Date(item?.trn_date).toLocaleDateString("en-GB")}</DataTable.Cell> */}
    //               <DataTable.Cell>
    //                 {receiptSettings?.custom_sl_flag === "N"
    //                   ? item?.receipt_no
    //                   ?.toString()
    //                   ?.substring(item?.receipt_no?.toString()?.length - 4):item?.rcpt_sl_no}
    //               </DataTable.Cell>
    //               {/* <DataTable.Cell>
    //                 {
    //                   item?.pay_mode === "C"
    //                     ? "Cash"
    //                     : item?.pay_mode === "D"
    //                       ? "Card"
    //                       : item?.pay_mode === "U"
    //                         ? "UPI"
    //                         : item?.pay_mode === "R"
    //                           ? "Credit"
    //                           : "Some Error!"
    //                 }
    //               </DataTable.Cell> */}
    //               <DataTable.Cell>{item?.no_of_items}</DataTable.Cell>
    //               <DataTable.Cell>{item?.price}</DataTable.Cell>
    //               {receiptSettings?.gst_flag === "Y" && (
    //                 <DataTable.Cell>{totalGST}</DataTable.Cell>
    //               )}
    //               <DataTable.Cell>{item?.discount_amt}</DataTable.Cell>
    //               <DataTable.Cell>{item?.net_amt}</DataTable.Cell>
    //             </DataTable.Row>
    //           )
    //         })}
    //       </DataTable>
    //       <View style={{ padding: normalize(10) }}>
    //         <Text
    //           variant="labelMedium"
    //           style={{ color: '#008181' }}>
    //           TOTAL QTY: {totalQty}  TOTAL CANCELLED: ₹{totalNetAmount}
    //         </Text>
    //       </View>
    //     </SurfacePaper>}
    //     {cancelledBillsReport.length>0 && <View
    //       style={{
    //         paddingHorizontal: normalize(20),
    //         paddingBottom: normalize(10),
    //       }}>
    //       <ButtonPaper
    //         icon={"cloud-print-outline"}
    //         buttonColor={theme.colors.primaryContainer}
    //         textColor={theme.colors.onPrimaryContainer}
    //         onPress={() =>
    //           handlePrint(
    //             cancelledBillsReport,
    //             formattedFromDate,
    //             formattedToDate,
    //           )
    //         }
    //         mode="contained-tonal">
    //         PRINT
    //       </ButtonPaper>
    //     </View>}
    //   </ScrollView>
    // </SafeAreaView>
    <SafeAreaView style={[styles.container, { backgroundColor: theme.colors.background }]}>
  <ScrollView keyboardShouldPersistTaps="handled">
    <View style={{ alignItems: "center", marginBottom: normalize(20) }}>
      <HeaderImage
        isBackEnabled
        imgLight={greenRep}
        imgDark={greenRepDark}
        borderRadius={30}
        blur={10}
      >
        Cancelled Bills Report
      </HeaderImage>
    </View>

    <View
      style={{
        padding: normalize(10),
        flexDirection: "row",
        justifyContent: "space-around",
        alignItems: "center",
                        backgroundColor: colorScheme === "dark" ? "#2e2929ff" : "#f5f9ff",

        borderRadius: normalize(8),
        marginHorizontal: normalize(16),
        marginBottom: normalize(16),
        elevation: 1,
      }}
    >
      <ButtonPaper
                        textColor={colorScheme === "dark" ? "#009689" : "#008181"}

        onPress={() => setOpenFromDate(true)}
        mode="text"
      >
        FROM: {fromDate?.toLocaleDateString("en-GB")}
      </ButtonPaper>
      <ButtonPaper
                        textColor={colorScheme === "dark" ? "#009689" : "#008181"}

        onPress={() => setOpenToDate(true)}
        mode="text"
      >
        TO: {toDate?.toLocaleDateString("en-GB")}
      </ButtonPaper>
    </View>

    <DatePicker
      modal
      mode="date"
      open={openFromDate}
      date={fromDate}
      onConfirm={date => {
        setOpenFromDate(false);
        setFromDate(date);
      }}
      onCancel={() => setOpenFromDate(false)}
    />
    <DatePicker
      modal
      mode="date"
      open={openToDate}
      date={toDate}
      onConfirm={date => {
        setOpenToDate(false);
        setToDate(date);
      }}
      onCancel={() => setOpenToDate(false)}
    />

    <View style={{ paddingHorizontal: normalize(20), paddingBottom: normalize(16) }}>
      <ButtonPaper
        onPress={() => handleGetCollectionReport(formattedFromDate, formattedToDate)}
        mode="contained-tonal"
                        buttonColor={colorScheme === "dark" ? "#009689" : "#008181"}

        textColor="white"
        disabled={isDisabled}
        loading={isLoading}
        style={{ borderRadius: normalize(8) }}
      >
        SUBMIT
      </ButtonPaper>
    </View>

    {cancelledBillsReport.length > 0 && (
      <SurfacePaper
                        backgroundColor={colorScheme === "dark" ? "#2e2929ff" : "#fff"}

        style={{
          marginHorizontal: normalize(16),
          borderRadius: normalize(8),
          elevation: 1,
          borderWidth: 1,
                              borderColor: colorScheme === "dark" ? "#2e2929ff" : "#ececf0ff",

          marginBottom: normalize(16),
          padding: normalize(12),
        }}
      >
        <DataTable>
          <DataTable.Header style={[titleStyle, { backgroundColor: colorScheme === "dark" ? "#009689" : '#008181', borderRadius: normalize(6) }]}>
            <DataTable.Title textStyle={[titleTextStyle, { color: '#fff' }]}>Rcpt. No.</DataTable.Title>
            <DataTable.Title textStyle={[titleTextStyle, { color: '#fff' }]}>Qty.</DataTable.Title>
            <DataTable.Title textStyle={[titleTextStyle, { color: '#fff' }]}>Price</DataTable.Title>
            {receiptSettings?.gst_flag === "Y" && (
              <DataTable.Title textStyle={[titleTextStyle, { color: '#fff' }]}>GST</DataTable.Title>
            )}
            <DataTable.Title textStyle={[titleTextStyle, { color: '#fff' }]}>Dis.</DataTable.Title>
            <DataTable.Title textStyle={[titleTextStyle, { color: '#fff' }]}>Total Amt.</DataTable.Title>
          </DataTable.Header>
          {cancelledBillsReport.map(item => {
            let totalGST = item?.cgst_amt + item?.sgst_amt;
            totalNetAmount += item?.net_amt;
            totalQty += item?.no_of_items;
            return (
              <DataTable.Row key={item?.receipt_no}>
                <DataTable.Cell textStyle={{ fontSize: normalize(14), fontWeight: '500' }}>
                  {receiptSettings?.custom_sl_flag === "N"
                    ? item?.receipt_no?.toString()?.substring(item?.receipt_no?.toString()?.length - 4)
                    : item?.rcpt_sl_no}
                </DataTable.Cell>
                <DataTable.Cell textStyle={{ fontSize: normalize(14), fontWeight: '500' }}>{item?.no_of_items}</DataTable.Cell>
                <DataTable.Cell textStyle={{ fontSize: normalize(14), fontWeight: '500' }}>{item?.price}</DataTable.Cell>
                {receiptSettings?.gst_flag === "Y" && (
                  <DataTable.Cell textStyle={{ fontSize: normalize(14), fontWeight: '500' }}>{totalGST}</DataTable.Cell>
                )}
                <DataTable.Cell textStyle={{ fontSize: normalize(14), fontWeight: '500' }}>{item?.discount_amt}</DataTable.Cell>
                <DataTable.Cell textStyle={{ fontSize: normalize(14), fontWeight: '500' }}>{item?.net_amt}</DataTable.Cell>
              </DataTable.Row>
            );
          })}
        </DataTable>
        <View style={{ padding: normalize(10), borderTopWidth: 1, borderTopColor: '#ececf0ff', marginTop: normalize(10) }}>
          <Text
            variant="labelMedium"
            style={{
                                          color: colorScheme === "dark" ? "#009689" : '#008181',

              fontWeight: '500',
              fontSize: normalize(14),
            }}
          >
            TOTAL QTY: {totalQty}  TOTAL CANCELLED: ₹{totalNetAmount}
          </Text>
        </View>
      </SurfacePaper>
    )}

    {cancelledBillsReport.length > 0 && (
      <View style={{ paddingHorizontal: normalize(20), paddingBottom: normalize(16) }}>
        <ButtonPaper
          icon="cloud-print-outline"
                    buttonColor={colorScheme === "dark" ? "#009689" : '#008181'}

          textColor="white"
          onPress={() => handlePrint(cancelledBillsReport, formattedFromDate, formattedToDate)}
          mode="contained-tonal"
          style={{ borderRadius: normalize(8) }}
        >
          PRINT
        </ButtonPaper>
      </View>
    )}
  </ScrollView>
</SafeAreaView>

  )
}

export default CancelledBillsReportScreen

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
  },

  title: {
    textAlign: "center",
  },
})
