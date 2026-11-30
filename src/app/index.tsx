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
        <View style={styles.heroSection}>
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

          <View style={styles.heroDivider} />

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
              placeholderTextColor="#6E6E68"
            />
          </View>
        </View>

        <View style={styles.discoverSection}>
          <View style={styles.discoverMetaRow}>
            <View style={styles.editorialPill}>
              <Text style={styles.editorialPillText}>01 / DISCOVER</Text>
            </View>
            <Text style={styles.discoverMetaNote}>CATEGORY INDEX</Text>
          </View>

          <Text style={styles.discoverHeading}>SHOP BY CATEGORY</Text>
          <Text style={styles.discoverDescription}>
            From your next notebook to late-night study snacks, explore the essentials that keep
            campus life moving.
          </Text>

          <View style={styles.indexHeaderRule} />

          <View style={styles.categoryRow}>
            <View style={[styles.categoryNumBox, styles.accentOrange]}>
              <Text style={styles.categoryNumberDark}>01</Text>
            </View>
            <View style={styles.categoryTextCol}>
              <Text style={styles.categoryName}>STUDY GEAR</Text>
              <Text style={styles.categoryDesc}>Notebooks, pens and stationery.</Text>
            </View>
            <View style={[styles.categoryAccentBar, styles.accentOrange]} />
          </View>

          <View style={styles.rowDivider} />

          <View style={styles.categoryRow}>
            <View style={[styles.categoryNumBox, styles.accentYellow]}>
              <Text style={styles.categoryNumberDark}>02</Text>
            </View>
            <View style={styles.categoryTextCol}>
              <Text style={styles.categoryName}>SNACKS &amp; DRINKS</Text>
              <Text style={styles.categoryDesc}>Fuel for long study sessions.</Text>
            </View>
            <View style={[styles.categoryAccentBar, styles.accentYellow]} />
          </View>

          <View style={styles.rowDivider} />

          <View style={styles.categoryRow}>
            <View style={[styles.categoryNumBox, styles.accentGreen]}>
              <Text style={styles.categoryNumberDark}>03</Text>
            </View>
            <View style={styles.categoryTextCol}>
              <Text style={styles.categoryName}>CAMPUS ESSENTIALS</Text>
              <Text style={styles.categoryDesc}>Bottles, bags and everyday gear.</Text>
            </View>
            <View style={[styles.categoryAccentBar, styles.accentGreen]} />
          </View>

          <View style={styles.rowDivider} />

          <View style={styles.categoryRow}>
            <View style={[styles.categoryNumBox, styles.accentBlue]}>
              <Text style={styles.categoryNumberLight}>04</Text>
            </View>
            <View style={styles.categoryTextCol}>
              <Text style={styles.categoryName}>ROOM &amp; LIVING</Text>
              <Text style={styles.categoryDesc}>Everything that makes your space yours.</Text>
            </View>
            <View style={[styles.categoryAccentBar, styles.accentBlue]} />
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
    backgroundColor: '#171717',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 24,
  },
  heroSection: {
    backgroundColor: '#171717',
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 22,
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
    borderWidth: 1.5,
    borderColor: '#F5F4F0',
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
    color: '#F5F4F0',
    letterSpacing: -0.8,
  },
  locationBox: {
    flexShrink: 1,
    backgroundColor: '#222220',
    borderWidth: 1,
    borderColor: '#3A3A36',
    paddingHorizontal: 8,
    paddingVertical: 5,
    alignItems: 'flex-end',
  },
  locationTitle: {
    fontSize: 9,
    fontWeight: '800',
    color: '#F5F4F0',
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
    marginTop: 12,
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
    color: '#F5F4F0',
    letterSpacing: 1,
  },
  heroDivider: {
    height: 1,
    backgroundColor: '#2E2E2B',
    marginTop: 14,
    marginBottom: 16,
  },
  heroMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  heroIssueLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#B8F34A',
    letterSpacing: 1,
  },
  accentBlocksRow: {
    flexDirection: 'row',
    gap: 4,
  },
  accentBlock: {
    width: 10,
    height: 10,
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
    fontSize: 38,
    fontWeight: '900',
    color: '#F5F4F0',
    lineHeight: 44,
    letterSpacing: -1,
  },
  heroSecondLine: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  heroHighlightBox: {
    backgroundColor: '#FFD629',
    paddingHorizontal: 8,
    paddingVertical: 1,
  },
  heroHighlightText: {
    fontSize: 36,
    fontWeight: '900',
    color: '#171717',
    lineHeight: 40,
    letterSpacing: -1,
  },
  heroSubtitle: {
    fontSize: 15,
    fontWeight: '400',
    color: '#BDBDB7',
    lineHeight: 22,
    marginBottom: 18,
  },
  heroColorRule: {
    flexDirection: 'row',
    height: 6,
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
    backgroundColor: '#222220',
    borderTopWidth: 1,
    borderTopColor: '#353531',
    borderBottomWidth: 3,
    borderBottomColor: '#FF5A1F',
    paddingHorizontal: 18,
    paddingVertical: 18,
  },
  searchLabel: {
    fontSize: 10,
    fontWeight: '800',
    color: '#F5F4F0',
    letterSpacing: 1.2,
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
  discoverSection: {
    backgroundColor: '#F5F4F0',
    paddingHorizontal: 18,
    paddingTop: 22,
    paddingBottom: 20,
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
    fontWeight: '800',
    color: '#5C5C57',
    letterSpacing: 1,
  },
  discoverHeading: {
    fontSize: 26,
    fontWeight: '900',
    color: '#171717',
    letterSpacing: -0.6,
    marginBottom: 8,
  },
  discoverDescription: {
    fontSize: 14,
    fontWeight: '400',
    color: '#2C2C2A',
    lineHeight: 21,
    marginBottom: 18,
  },
  indexHeaderRule: {
    height: 2,
    backgroundColor: '#171717',
  },
  categoryRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    gap: 14,
  },
  categoryNumBox: {
    width: 36,
    height: 36,
    borderWidth: 1.5,
    borderColor: '#171717',
    alignItems: 'center',
    justifyContent: 'center',
  },
  categoryNumberDark: {
    fontSize: 15,
    fontWeight: '900',
    color: '#171717',
  },
  categoryNumberLight: {
    fontSize: 15,
    fontWeight: '900',
    color: '#FFFFFF',
  },
  categoryTextCol: {
    flex: 1,
  },
  categoryName: {
    fontSize: 15,
    fontWeight: '900',
    color: '#171717',
    letterSpacing: 0.4,
    marginBottom: 2,
  },
  categoryDesc: {
    fontSize: 13,
    fontWeight: '400',
    color: '#474742',
    lineHeight: 18,
  },
  categoryAccentBar: {
    width: 8,
    height: 24,
    borderWidth: 1,
    borderColor: '#171717',
  },
  rowDivider: {
    height: 1,
    backgroundColor: '#BDBDB7',
  },
  footer: {
    backgroundColor: '#171717',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 18,
    paddingVertical: 16,
  },
  footerBrand: {
    fontSize: 13,
    fontWeight: '900',
    color: '#F5F4F0',
    letterSpacing: -0.3,
  },
  footerNote: {
    fontSize: 10,
    fontWeight: '700',
    color: '#BDBDB7',
    letterSpacing: 0.8,
  },
});
