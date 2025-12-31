/**
 * Help & Support Screen
 * FAQs and support options
 */

import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  StatusBar,
  Linking,
} from 'react-native';
import Icon from 'react-native-vector-icons/Ionicons';
import { useTheme } from '../context/ThemeContext';

const HelpSupportScreen = ({ navigation }) => {
  const { isDarkMode, colors } = useTheme();
  const [expandedFaq, setExpandedFaq] = useState(null);

  const contactOptions = [
    {
      id: 1,
      icon: 'mail',
      title: 'Email Support',
      subtitle: 'support@tradingview.com',
      color: '#4A90E2',
      onPress: () => Linking.openURL('mailto:support@tradingview.com'),
    },
    {
      id: 2,
      icon: 'call',
      title: 'Phone Support',
      subtitle: '+1 (555) 123-4567',
      color: '#00E676',
      onPress: () => Linking.openURL('tel:+15551234567'),
    },
    {
      id: 3,
      icon: 'chatbubbles',
      title: 'Live Chat',
      subtitle: 'Chat with our team',
      color: '#FF9800',
      onPress: () => {},
    },
    {
      id: 4,
      icon: 'logo-whatsapp',
      title: 'WhatsApp',
      subtitle: 'Message us on WhatsApp',
      color: '#25D366',
      onPress: () => Linking.openURL('https://wa.me/15551234567'),
    },
  ];

  const faqs = [
    {
      id: 1,
      question: 'How do I deposit funds?',
      answer: 'Go to Wallet > Deposit, select your preferred payment method (Bank Transfer, UPI, USDT, etc.), enter the amount, and follow the instructions.',
    },
    {
      id: 2,
      question: 'How long does withdrawal take?',
      answer: 'Withdrawals are processed within 24-48 hours. Bank transfers may take 3-5 business days, while crypto withdrawals are usually instant.',
    },
    {
      id: 3,
      question: 'What are the trading fees?',
      answer: 'We charge a commission of 2-5% per trade depending on your subscription plan. Premium members get lower fees.',
    },
    {
      id: 4,
      question: 'How does the referral program work?',
      answer: 'Share your referral link with friends. You earn 10% commission on their trading activity. The more active referrals, the higher your earnings!',
    },
    {
      id: 5,
      question: 'Is my money safe?',
      answer: 'Yes! We use bank-level encryption and store funds in secure, regulated financial institutions. Your account is protected with 2FA.',
    },
    {
      id: 6,
      question: 'How do I verify my account?',
      answer: 'Go to Settings > Account Verification. Upload your ID proof and address proof. Verification takes 24-48 hours.',
    },
  ];

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <StatusBar barStyle={isDarkMode ? "light-content" : "dark-content"} backgroundColor={colors.background} />

      {/* Header */}
      <View style={[styles.header, { backgroundColor: colors.headerBackground, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Icon name="arrow-back" size={24} color={colors.primary} />
        </TouchableOpacity>
        <Text style={[styles.headerTitle, { color: colors.primary }]}>Help & Support</Text>
        <View style={styles.placeholder} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Contact Support */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Contact Us</Text>
        <View style={styles.contactSection}>
          {contactOptions.map((option) => (
            <TouchableOpacity
              key={option.id}
              style={[styles.contactCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
              onPress={option.onPress}
            >
              <View style={[styles.contactIcon, { backgroundColor: `${option.color}20` }]}>
                <Icon name={option.icon} size={24} color={option.color} />
              </View>
              <View style={styles.contactInfo}>
                <Text style={[styles.contactTitle, { color: colors.text }]}>{option.title}</Text>
                <Text style={[styles.contactSubtitle, { color: colors.textSecondary }]}>{option.subtitle}</Text>
              </View>
              <Icon name="chevron-forward" size={20} color={colors.textTertiary} />
            </TouchableOpacity>
          ))}
        </View>

        {/* FAQs */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Frequently Asked Questions</Text>
        <View style={styles.faqSection}>
          {faqs.map((faq) => (
            <View key={faq.id} style={[styles.faqCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
              <TouchableOpacity
                style={styles.faqHeader}
                onPress={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
              >
                <Icon
                  name={expandedFaq === faq.id ? "remove-circle" : "add-circle"}
                  size={22}
                  color={colors.primary}
                />
                <Text style={[styles.faqQuestion, { color: colors.text }]}>{faq.question}</Text>
              </TouchableOpacity>
              {expandedFaq === faq.id && (
                <Text style={[styles.faqAnswer, { color: colors.textSecondary }]}>{faq.answer}</Text>
              )}
            </View>
          ))}
        </View>

        {/* Quick Links */}
        <Text style={[styles.sectionTitle, { color: colors.text }]}>Quick Links</Text>
        <View style={styles.linksSection}>
          <TouchableOpacity style={[styles.linkCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
            <Icon name="document-text" size={22} color={colors.primary} />
            <Text style={[styles.linkText, { color: colors.text }]}>Terms & Conditions</Text>
            <Icon name="chevron-forward" size={18} color={colors.textTertiary} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.linkCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
            <Icon name="shield-checkmark" size={22} color={colors.primary} />
            <Text style={[styles.linkText, { color: colors.text }]}>Privacy Policy</Text>
            <Icon name="chevron-forward" size={18} color={colors.textTertiary} />
          </TouchableOpacity>

          <TouchableOpacity style={[styles.linkCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
            <Icon name="information-circle" size={22} color={colors.primary} />
            <Text style={[styles.linkText, { color: colors.text }]}>About Us</Text>
            <Icon name="chevron-forward" size={18} color={colors.textTertiary} />
          </TouchableOpacity>
        </View>

        <View style={{ height: 30 }} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 50,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
  },
  placeholder: {
    width: 32,
  },
  content: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    marginTop: 20,
    marginBottom: 12,
  },
  contactSection: {
    gap: 12,
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  contactIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  contactInfo: {
    flex: 1,
  },
  contactTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 2,
  },
  contactSubtitle: {
    fontSize: 13,
  },
  faqSection: {
    gap: 12,
  },
  faqCard: {
    borderRadius: 12,
    borderWidth: 1,
    padding: 16,
  },
  faqHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  faqQuestion: {
    flex: 1,
    fontSize: 15,
    fontWeight: '600',
  },
  faqAnswer: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: 12,
    marginLeft: 34,
  },
  linksSection: {
    gap: 12,
  },
  linkCard: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    gap: 12,
  },
  linkText: {
    flex: 1,
    fontSize: 15,
    fontWeight: '500',
  },
});

export default HelpSupportScreen;
