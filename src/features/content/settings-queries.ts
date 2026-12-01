import { createClient } from "@/lib/supabase/server";

export interface PublicSettings {
  phones: string[];
  email: string;
  location: string;
  motto: string;
  slogan: string;
  announcement: string;
  welcomeLead: string;
  welcomeSub: string;
  tagline: string;
  admissions: string;
  admissionsCta: string;
  enrichment: {
    title: string;
    description: string;
  };
}

function asStringArray(value: unknown): string[] {
  if (Array.isArray(value)) {
    return value.filter((item): item is string => typeof item === 'string' && item.trim().length > 0);
  }
  return [];
}

function asString(value: unknown, fallback: string): string {
  if (typeof value === 'string' && value.trim().length > 0) {
    return value;
  }
  return fallback;
}

export async function getPublicSettings(): Promise<PublicSettings> {
  if (process.env.NODE_ENV === 'test') {
    return {
      phones: ['0708255641', '0798313906'],
      email: 'gloriousgroupofschool001@gmail.com',
      location: 'Sixers, Kitengela, Kajiado County, Kenya',
      motto: 'Education is the key for a better tomorrow.',
      slogan: 'Excellence in Learning. Success for Life.',
      announcement: 'Admissions Ongoing. Enquire Today.',
      welcomeLead: 'Give Your Child a Brighter Tomorrow.',
      welcomeSub: "Your Child's Future Starts Here!",
      tagline: 'Nurturing Bright Minds, Building Confident Futures.',
      admissions: 'Admissions Ongoing',
      admissionsCta: 'Enquire Today',
      enrichment: {
        title: 'Computer & German Lessons',
        description: 'Computer lessons and German lessons are offered to all learners from Grade 1 to Grade 9, giving every child access to digital skills and an additional language.'
      }
    };
  }

  const supabase = await createClient();
  const { data, error } = await supabase
    .from('site_settings')
    .select('key, value')
    .in('key', [
      'contact_phones',
      'contact_email',
      'school_location',
      'school_motto',
      'school_slogan',
      'announcement',
      'welcome_lead',
      'welcome_sub',
      'tagline',
      'admissions',
      'admissions_cta',
      'enrichment_title',
      'enrichment_description'
    ]);

  if (!error && data) {
    const values = Object.fromEntries(data.map(row => [row.key, row.value]));
    return {
      phones: asStringArray(values.contact_phones),
      email: asString(values.contact_email, 'gloriousgroupofschool001@gmail.com'),
      location: asString(values.school_location, 'Sixers, Kitengela, Kajiado County, Kenya'),
      motto: asString(values.school_motto, 'Education is the key for a better tomorrow.'),
      slogan: asString(values.school_slogan, 'Excellence in Learning. Success for Life.'),
      announcement: asString(values.announcement, 'Admissions Ongoing. Enquire Today.'),
      welcomeLead: asString(values.welcome_lead, 'Give Your Child a Brighter Tomorrow.'),
      welcomeSub: asString(values.welcome_sub, "Your Child's Future Starts Here!"),
      tagline: asString(values.tagline, 'Nurturing Bright Minds, Building Confident Futures.'),
      admissions: asString(values.admissions, 'Admissions Ongoing'),
      admissionsCta: asString(values.admissions_cta, 'Enquire Today'),
      enrichment: {
        title: asString(values.enrichment_title, 'Computer & German Lessons'),
        description: asString(values.enrichment_description, 'Computer lessons and German lessons are offered to all learners from Grade 1 to Grade 9, giving every child access to digital skills and an additional language.')
      }
    };
  }

  // Fallback to defaults
  return {
    phones: ['0708255641', '0798313906'],
    email: 'gloriousgroupofschool001@gmail.com',
    location: 'Sixers, Kitengela, Kajiado County, Kenya',
    motto: 'Education is the key for a better tomorrow.',
    slogan: 'Excellence in Learning. Success for Life.',
    announcement: 'Admissions Ongoing. Enquire Today.',
    welcomeLead: 'Give Your Child a Brighter Tomorrow.',
    welcomeSub: "Your Child's Future Starts Here!",
    tagline: 'Nurturing Bright Minds, Building Confident Futures.',
    admissions: 'Admissions Ongoing',
    admissionsCta: 'Enquire Today',
    enrichment: {
      title: 'Computer & German Lessons',
      description: 'Computer lessons and German lessons are offered to all learners from Grade 1 to Grade 9, giving every child access to digital skills and an additional language.'
    }
  };
}