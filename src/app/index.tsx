import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}>
        <View style={styles.headerSection}>
          <View style={styles.headerTopRow}>
            <View style={styles.brandRow}>
              <View style={styles.brandMark}>
                <Text style={styles.brandMarkText}>C.</Text>
              </View>
              <Text style={styles.brandName}>CAMPUS.</Text>
            </View>

            <View style={styles.locationBox}>
              <Text style={styles.locationTitle}>SCALER SCHOOL OF TECHNOLOGY</Text>
              <Text style={styles.locationCity}>BENGALURU</Text>
            </View>
          </View>

          <View style={styles.taglineRow}>
            <View style={styles.taglineDot} />
            <Text style={styles.tagline}>YOUR CAMPUS. YOUR EVERYDAY ESSENTIALS.</Text>
          </View>
        </View>

        <View style={styles.heroCard}>
          <View style={styles.heroMetaRow}>
            <Text style={styles.heroIssueLabel}>EDITION 01 / STUDENT UTILITY</Text>
            <View style={styles.accentBlocksRow}>
              <View style={[styles.accentBlock, styles.accentOrange]} />
              <View style={[styles.accentBlock, styles.accentYellow]} />
              <View style={[styles.accentBlock, styles.accentGreen]} />
              <View style={[styles.accentBlock, styles.accentBlue]} />
            </View>
          </View>

          <View style={styles.heroHeadlineGroup}>
            <Text style={styles.heroHeadline}>LIFE HAPPENS.</Text>
            <View style={styles.heroSecondLine}>
              <Text style={styles.heroHeadline}>BE </Text>
              <View style={styles.heroHighlightBox}>
                <Text style={styles.heroHighlightText}>READY.</Text>
              </View>
            </View>
          </View>

          <Text style={styles.heroSubtitle}>
            Everything you need to make campus life a little easier.
          </Text>

          <View style={styles.heroColorRule}>
            <View style={[styles.ruleSegment, styles.ruleOrange]} />
            <View style={[styles.ruleSegment, styles.ruleYellow]} />
            <View style={[styles.ruleSegment, styles.ruleGreen]} />
            <View style={[styles.ruleSegment, styles.ruleBlue]} />
          </View>
        </View>

        <View style={styles.searchSection}>
          <Text style={styles.searchLabel}>SEARCH CATALOG</Text>
          <View style={styles.searchContainer}>
            <View style={styles.searchBadge}>
              <Text style={styles.searchBadgeText}>FIND</Text>
            </View>
            <TextInput
              style={styles.searchInput}
              placeholder="Find your next campus essential..."
              placeholderTextColor="#787872"
            />
          </View>
        </View>

        <View style={styles.sectionDivider} />

        <View style={styles.discoverSection}>
          <View style={styles.discoverMetaRow}>
            <View style={styles.editorialPill}>
              <Text style={styles.editorialPillText}>01 / DISCOVER</Text>
            </View>
            <Text style={styles.discoverMetaNote}>CAMPUS ESSENTIALS</Text>
          </View>

          <Text style={styles.discoverHeading}>SHOP BY CATEGORY</Text>
          <Text style={styles.discoverDescription}>
            From your next notebook to late-night study snacks, explore the essentials that keep
            campus life moving.
          </Text>

          <View style={styles.editorialNoteBox}>
            <View style={styles.editorialNoteStripe} />
            <View style={styles.editorialNoteContent}>
              <Text style={styles.editorialNoteTitle}>BUILT FOR EVERYDAY CAMPUS LIFE</Text>
              <Text style={styles.editorialNoteText}>
                Stationery, snacks, study gear, bottles, and room essentials in one place.
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerBrand}>CAMPUS.</Text>
          <Text style={styles.footerNote}>SCALER CAMPUS • BENGALURU</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F5F4F0',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 96,
  },
  headerSection: {
    paddingBottom: 14,
    borderBottomWidth: 2,
    borderBottomColor: '#171717',
    marginBottom: 18,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  brandMark: {
    width: 30,
    height: 30,
    backgroundColor: '#FF5A1F',
    borderWidth: 2,
    borderColor: '#171717',
    alignItems: 'center',
    justifyContent: 'center',
  },
  brandMarkText: {
    fontSize: 15,
    fontWeight: '900',
    color: '#171717',
  },
  brandName: {
    fontSize: 26,
    fontWeight: '900',
    color: '#171717',
    letterSpacing: -0.8,
  },
  locationBox: {
    flexShrink: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#171717',
    paddingHorizontal: 8,
    paddingVertical: 5,
    alignItems: 'flex-end',
  },
  locationTitle: {
    fontSize: 9,
    fontWeight: '800',
    color: '#171717',
    letterSpacing: 0.6,
  },
  locationCity: {
    fontSize: 9,
    fontWeight: '700',
    color: '#FF5A1F',
    letterSpacing: 0.8,
    marginTop: 1,
  },
  taglineRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 8,
  },
  taglineDot: {
    width: 8,
    height: 8,
    backgroundColor: '#FF5A1F',
  },
  tagline: {
    flexShrink: 1,
    fontSize: 11,
    fontWeight: '800',
    color: '#171717',
    letterSpacing: 1,
  },
  heroCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#171717',
    padding: 18,
    marginBottom: 18,
  },
  heroMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  heroIssueLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#171717',
    letterSpacing: 1,
  },
  accentBlocksRow: {
    flexDirection: 'row',
    gap: 4,
  },
  accentBlock: {
    width: 10,
    height: 10,
    borderWidth: 1,
    borderColor: '#171717',
  },
  accentOrange: {
    backgroundColor: '#FF5A1F',
  },
  accentYellow: {
    backgroundColor: '#FFD629',
  },
  accentGreen: {
    backgroundColor: '#B8F34A',
  },
  accentBlue: {
    backgroundColor: '#3568FF',
  },
  heroHeadlineGroup: {
    marginBottom: 12,
  },
  heroHeadline: {
    fontSize: 36,
    fontWeight: '900',
    color: '#171717',
    lineHeight: 42,
    letterSpacing: -1,
  },
  heroSecondLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  heroHighlightBox: {
    backgroundColor: '#FFD629',
    borderWidth: 2,
    borderColor: '#171717',
    paddingHorizontal: 8,
    paddingVertical: 1,
  },
  heroHighlightText: {
    fontSize: 34,
    fontWeight: '900',
    color: '#171717',
    lineHeight: 38,
    letterSpacing: -1,
  },
  heroSubtitle: {
    fontSize: 15,
    fontWeight: '500',
    color: '#2C2C2A',
    lineHeight: 22,
    marginBottom: 16,
  },
  heroColorRule: {
    flexDirection: 'row',
    height: 6,
    borderWidth: 1,
    borderColor: '#171717',
  },
  ruleSegment: {
    flex: 1,
  },
  ruleOrange: {
    backgroundColor: '#FF5A1F',
  },
  ruleYellow: {
    backgroundColor: '#FFD629',
  },
  ruleGreen: {
    backgroundColor: '#B8F34A',
  },
  ruleBlue: {
    backgroundColor: '#3568FF',
  },
  searchSection: {
    marginBottom: 20,
  },
  searchLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#171717',
    letterSpacing: 1.1,
    marginBottom: 8,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 2,
    borderColor: '#171717',
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 10,
  },
  searchBadge: {
    backgroundColor: '#3568FF',
    borderWidth: 1.5,
    borderColor: '#171717',
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  searchBadgeText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#FFFFFF',
    letterSpacing: 0.8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontWeight: '500',
    color: '#171717',
    paddingVertical: 6,
  },
  sectionDivider: {
    height: 1.5,
    backgroundColor: '#BDBDB7',
    marginBottom: 20,
  },
  discoverSection: {
    marginBottom: 24,
  },
  discoverMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  editorialPill: {
    backgroundColor: '#B8F34A',
    borderWidth: 1.5,
    borderColor: '#171717',
    paddingHorizontal: 8,
    paddingVertical: 3,
  },
  editorialPillText: {
    fontSize: 10,
    fontWeight: '900',
    color: '#171717',
    letterSpacing: 0.9,
  },
  discoverMetaNote: {
    fontSize: 10,
    fontWeight: '700',
    color: '#787872',
    letterSpacing: 1,
  },
  discoverHeading: {
    fontSize: 24,
    fontWeight: '900',
    color: '#171717',
    letterSpacing: -0.5,
    marginBottom: 8,
  },
  discoverDescription: {
    fontSize: 15,
    fontWeight: '400',
    color: '#2C2C2A',
    lineHeight: 22,
    marginBottom: 16,
  },
  editorialNoteBox: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#171717',
  },
  editorialNoteStripe: {
    width: 8,
    backgroundColor: '#FF5A1F',
    borderRightWidth: 1.5,
    borderRightColor: '#171717',
  },
  editorialNoteContent: {
    flex: 1,
    padding: 12,
  },
  editorialNoteTitle: {
    fontSize: 10,
    fontWeight: '800',
    color: '#171717',
    letterSpacing: 0.9,
    marginBottom: 4,
  },
  editorialNoteText: {
    fontSize: 13,
    color: '#474742',
    lineHeight: 19,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 14,
    borderTopWidth: 1.5,
    borderTopColor: '#BDBDB7',
  },
  footerBrand: {
    fontSize: 13,
    fontWeight: '900',
    color: '#171717',
    letterSpacing: -0.3,
  },
  footerNote: {
    fontSize: 10,
    fontWeight: '700',
    color: '#787872',
    letterSpacing: 0.8,
  },
});
