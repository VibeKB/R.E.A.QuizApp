import { Question } from '@/schemas/question';

let questionsCache: Question[] | null = null;

export async function loadQuestions(): Promise<Question[]> {
  if (questionsCache) {
    return questionsCache;
  }

  try {
    const sampleQuestions: Question[] = [
      {
        id: 'LH-EXPR-001',
        type: 'MCQ',
        topic: '법률행위',
        subtopic: '표현대리',
        tags: ['무권대리', '권한을넘은표현대리', '거래안전'],
        difficulty: 3,
        stem: '다음 중 \'권한을 넘은 표현대리\'의 성립요건으로 가장 적절한 것은?',
        choices: [
          '본인이 상대방에게 외관을 직접 부여했을 것',
          '상대방에게 정당한 사유가 있을 것',
          '대리권 소멸 후의 외관이 존재할 것',
          '대리권이 전혀 발생한 적이 없을 것'
        ],
        answer: '상대방에게 정당한 사유가 있을 것',
        explanation: '권한을 넘은 표현대리는 \'외관+상대방의 정당한 신뢰\'가 핵심. ①은 \'권한수여 표시\' 유형 취지, ③은 \'대리권 소멸 후의 표현대리\'. ④는 표현대리 3유형 중 \'권한수여 표시\'가 아니라 \'무권대리\' 전제 부정으로 틀림.',
        rationale: '민법 제125조~제129조 요지'
      },
      {
        id: 'LH-EXPR-002',
        type: 'OX',
        topic: '법률행위',
        subtopic: '표현대리',
        tags: ['표현대리', '권한수여표시'],
        difficulty: 2,
        stem: '권한수여 표시의 표현대리는 본인이 상대방에게 외관을 직접 부여한 경우에만 성립한다.',
        answer: false,
        explanation: '권한수여 표시는 본인이 직접 외관을 부여하지 않아도, 본인의 행위로 인해 외관이 형성되면 성립한다. 예를 들어, 대리권을 수여한 후 이를 철회하지 않은 경우에도 표현대리가 성립할 수 있다.',
        rationale: '민법 제125조'
      },
      {
        id: 'LH-PROP-001',
        type: 'MCQ',
        topic: '물권법',
        subtopic: '법정지상권',
        tags: ['법정지상권', '토지건물분리', '저당권실행'],
        difficulty: 4,
        stem: '갑 소유 토지 위 건물을 을이 소유하던 중 토지만 병에게 매각된 경우, 법정지상권 성립 요건으로 가장 옳은 것은?',
        choices: [
          '토지와 건물이 동일인 소유였던 사실',
          '건물이 독립된 부동산으로 등기되어 있을 것',
          '토지·건물 소유자가 달라진 원인이 \'저당권 실행\'일 것',
          '건물 철거 특약이 없을 것'
        ],
        answer: '건물 철거 특약이 없을 것',
        explanation: '법정지상권은 원칙적으로 저당권 실행뿐 아니라 분리처분에서도 문제. 핵심은 토지·건물 소유 분리 + 건물 존속의사 추정(철거특약 없을 것). ①은 \'동일인 소유\'가 아니라 분리가 요건. ②는 등기 필요 없음. ③은 저당권 실행으로 한정 아님.',
        rationale: '민법 제366조의2'
      },
      {
        id: 'LH-CONTRACT-001',
        type: 'FILL',
        topic: '계약법',
        subtopic: '동시이행항변권',
        tags: ['동시이행항변권', '쌍무계약'],
        difficulty: 2,
        stem: '동시이행항변권은 채권자와 채무자가 서로 대가적 급부를 이행하는 ( ) 계약에서 주로 문제 된다.',
        answer: '쌍무',
        explanation: '쌍무계약의 대가관계에서 각 급부가 동시이행관계에 있을 때 항변권이 발생한다.',
        rationale: '민법 제536조'
      },
      {
        id: 'LH-SPECIAL-001',
        type: 'MCQ',
        topic: '민사특별법',
        subtopic: '주택임대차보호법',
        tags: ['주택임대차', '대항력', '우선변제권'],
        difficulty: 3,
        stem: '다음 중 주택임대차의 대항력 요건으로 가장 적절한 것은?',
        choices: [
          '대항력+확정일자',
          '대항력만',
          '확정일자만',
          '전입신고 없이 가능'
        ],
        answer: '대항력+확정일자',
        explanation: '주택임대차의 대항력은 대항력+확정일자가 모두 필요하다. 대항력만으로는 제3자에게 대항할 수 없고, 확정일자만으로도 부족하다. 전입신고는 별도의 요건이다.',
        rationale: '주택임대차보호법 제3조'
      }
    ];

    questionsCache = sampleQuestions;
    return sampleQuestions;
  } catch (error) {
    console.error('Failed to load questions:', error);
    return [];
  }
}

export function filterQuestions(
  questions: Question[],
  filters: {
    topics?: string[];
    difficulties?: number[];
    types?: string[];
    tags?: string[];
  }
): Question[] {
  return questions.filter(question => {
    if (filters.topics && filters.topics.length > 0) {
      if (!filters.topics.includes(question.topic)) return false;
    }
    
    if (filters.difficulties && filters.difficulties.length > 0) {
      if (!filters.difficulties.includes(question.difficulty)) return false;
    }
    
    if (filters.types && filters.types.length > 0) {
      if (!filters.types.includes(question.type)) return false;
    }
    
    if (filters.tags && filters.tags.length > 0) {
      const hasMatchingTag = filters.tags.some(tag => 
        question.tags.some(questionTag => 
          questionTag.toLowerCase().includes(tag.toLowerCase())
        )
      );
      if (!hasMatchingTag) return false;
    }
    
    return true;
  });
}
