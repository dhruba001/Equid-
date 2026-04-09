import { View, Text, ScrollView, Pressable, Platform } from "react-native";
import { PlusCircle, Wallet, ArrowUpRight, ArrowDownLeft, Users, Receipt } from "lucide-react-native";
import { Link } from "expo-router";

export default function Dashboard() {
  return (
    <ScrollView className="flex-1 bg-background dark:bg-background-dark">
      {/* Maximum width constraint for Desktop Web, full width for mobile */}
      <View className="w-full max-w-5xl self-center p-6 sm:p-8">
        
        {/* Top Navigation */}
        <View className="flex-row justify-between items-center mb-8">
          <View>
            <Text className="text-sm text-text-muted font-medium uppercase tracking-wider">Overview</Text>
            <Text className="text-3xl font-extrabold text-primary dark:text-primary-dark mt-1">Hello, Dhruba</Text>
          </View>
          <View className="h-12 w-12 rounded-full bg-slate-200 dark:bg-slate-800 items-center justify-center shadow-sm">
            <Text className="text-xl font-bold text-text dark:text-text-dark">D</Text>
          </View>
        </View>

        {/* Financial Summary Cards */}
        <View className="flex-row flex-wrap justify-between gap-4 mb-10">
          {/* Net Balance (Income vs Expenses) */}
          <View className="flex-1 min-w-[250px] bg-primary dark:bg-primary-dark rounded-3xl p-6 shadow-sm">
            <View className="flex-row items-center space-x-2 mb-4">
              <Wallet color="#ffffff" size={20} />
              <Text className="text-slate-100 font-medium">Net Balance</Text>
            </View>
            <Text className="text-4xl text-white font-black tracking-tight">₹ 42,500</Text>
            <Text className="text-slate-200 mt-2 text-sm">+₹15k from Salary this month</Text>
          </View>

          {/* Owed to You */}
          <View className="flex-1 min-w-[200px] bg-surface dark:bg-surface-dark rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <View className="flex-row items-center space-x-2 mb-4">
              <ArrowDownLeft color="#10B981" size={20} />
              <Text className="text-text-muted font-medium">You are owed</Text>
            </View>
            <Text className="text-3xl text-success font-bold tracking-tight">₹ 5,200</Text>
            <Text className="text-text-muted mt-2 text-sm">Across 3 friends</Text>
          </View>

          {/* You Owe */}
          <View className="flex-1 min-w-[200px] bg-surface dark:bg-surface-dark rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800">
            <View className="flex-row items-center space-x-2 mb-4">
              <ArrowUpRight color="#EF4444" size={20} />
              <Text className="text-text-muted font-medium">You owe</Text>
            </View>
            <Text className="text-3xl text-danger font-bold tracking-tight">₹ 850</Text>
            <Text className="text-text-muted mt-2 text-sm">To "Goa Trip" group</Text>
          </View>
        </View>

        {/* Two Column Layout for Web: Groups vs Recent Activity */}
        <View className={`flex-1 ${Platform.OS === 'web' ? 'flex-row' : 'flex-col'} gap-8`}>
          
          {/* Left Column: Groups & Hot Actions */}
          <View className="flex-1">
            <Text className="text-xl font-bold text-text dark:text-text-dark mb-4">Active Groups</Text>
            <View className="space-y-3">
              {[
                { name: "Goa Weekend", owe: true, amt: "₹850", members: 4 },
                { name: "Apartment Rent", owe: false, amt: "0", members: 3 },
                { name: "Friday Dinner", owe: false, amt: "₹1,200", members: 5 }
              ].map((group, idx) => (
                <View key={idx} className="flex-row items-center justify-between p-4 bg-surface dark:bg-surface-dark rounded-2xl border border-slate-100 dark:border-slate-800">
                  <View className="flex-row items-center space-x-4">
                    <View className="h-10 w-10 bg-slate-100 dark:bg-slate-700 rounded-full items-center justify-center">
                      <Users size={18} color="#64748B" />
                    </View>
                    <View>
                      <Text className="text-lg font-bold text-text dark:text-text-dark">{group.name}</Text>
                      <Text className="text-sm text-text-muted">{group.members} members</Text>
                    </View>
                  </View>
                  <Text className={`font-bold ${group.owe ? 'text-danger' : group.amt === '0' ? 'text-text-muted' : 'text-success'}`}>
                    {group.owe ? `You owe ${group.amt}` : group.amt === '0' ? 'Settled' : `You are owed ${group.amt}`}
                  </Text>
                </View>
              ))}
            </View>
          </View>

          {/* Right Column: Recent Activity */}
          <View className="flex-1">
            <Text className="text-xl font-bold text-text dark:text-text-dark mb-4">Recent Activity</Text>
            <View className="bg-surface dark:bg-surface-dark rounded-3xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 space-y-6">
              {[
                { action: "You added 'Zomato Pizza'", type: "expense", amt: "₹800", date: "Today, 1:30 PM", icon: Receipt },
                { action: "Raj paid you", type: "settlement", amt: "₹1,500", date: "Yesterday", icon: Wallet },
                { action: "Salary credited", type: "income", amt: "₹15,000", date: "Mon, 9:00 AM", icon: ArrowDownLeft }
              ].map((log, idx) => (
                <View key={idx} className="flex-row items-center space-x-4">
                  <View className={`h-12 w-12 rounded-full items-center justify-center ${log.type === 'expense' ? 'bg-red-50 dark:bg-red-900/20' : log.type === 'income' ? 'bg-emerald-50 dark:bg-emerald-900/20' : 'bg-blue-50 dark:bg-blue-900/20'}`}>
                    <log.icon size={20} color={log.type === 'expense' ? '#EF4444' : log.type === 'income' ? '#10B981' : '#3B82F6'} />
                  </View>
                  <View className="flex-1">
                    <Text className="text-text dark:text-text-dark font-semibold">{log.action}</Text>
                    <Text className="text-text-muted text-sm">{log.date}</Text>
                  </View>
                  <Text className={`font-bold ${log.type === 'expense' ? 'text-text-muted' : 'text-success'}`}>
                    {log.type === 'expense' ? `-${log.amt}` : `+${log.amt}`}
                  </Text>
                </View>
              ))}
            </View>
          </View>
        </View>

        {/* Global Floating Action / Main Action for Web */}
        <View className="mt-10 items-center justify-center mb-10">
          <Pressable className="flex-row items-center bg-primary dark:bg-primary-dark px-8 py-4 rounded-full shadow-lg active:opacity-80 transition-opacity">
            <PlusCircle color="#ffffff" size={24} className="mr-3" />
            <Text className="text-white font-bold text-lg">Quick Add (Expense or Income)</Text>
          </Pressable>
        </View>

      </View>
    </ScrollView>
  );
}
